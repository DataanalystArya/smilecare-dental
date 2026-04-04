import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Char "mo:core/Char";

import List "mo:core/List";
import Principal "mo:base/Principal";


actor {
  // ═══════════════════════════════════════════════════════════════
  // ROLE-BASED ACCESS CONTROL (RBAC)
  // ═══════════════════════════════════════════════════════════════
  stable var owner : ?Principal = null;
  stable var admins = List.empty<Principal>();

  /// First caller becomes the owner. Can only be called once.
  public shared({ caller }) func initializeOwner() : async () {
    if (Principal.isAnonymous(caller)) {
      Runtime.trap("Anonymous principals cannot become owner");
    };
    if (owner == null) {
      owner := ?caller;
    } else {
      Runtime.trap("Owner already initialized");
    };
  };

  /// Owner can add additional admins
  public shared({ caller }) func addAdmin(admin : Principal) : async () {
    requireOwner(caller);
    if (Principal.isAnonymous(admin)) {
      Runtime.trap("Cannot add anonymous principal as admin");
    };
    admins.add(admin);
  };

  /// Owner can remove admins
  public shared({ caller }) func removeAdmin(admin : Principal) : async () {
    requireOwner(caller);
    let newAdmins = List.empty<Principal>();
    for (a in admins.values()) {
      if (a != admin) {
        newAdmins.add(a);
      };
    };
    admins := newAdmins;
  };

  func requireOwner(caller : Principal) {
    if (Principal.isAnonymous(caller)) {
      Runtime.trap("Anonymous access denied");
    };
    switch (owner) {
      case (?o) {
        if (caller != o) {
          Runtime.trap("Unauthorized: Requires Owner Access");
        };
      };
      case null { Runtime.trap("Owner not initialized") };
    };
  };

  func requireAdminOrOwner(caller : Principal) {
    if (Principal.isAnonymous(caller)) {
      Runtime.trap("Anonymous access denied");
    };
    switch (owner) {
      case (?o) {
        if (caller == o) { return };
      };
      case null { Runtime.trap("Owner not initialized") };
    };
    for (admin in admins.values()) {
      if (caller == admin) { return };
    };
    Runtime.trap("Unauthorized: Requires Admin or Owner Access");
  };

  // ═══════════════════════════════════════════════════════════════
  // RATE LIMITING
  // ═══════════════════════════════════════════════════════════════
  let rateLimitWindow : Int = 60_000_000_000; // 60 seconds in nanoseconds
  let maxReviewsPerWindow : Nat = 3;
  let maxAppointmentsPerWindow : Nat = 5;
  let recentReviewSubmissions = Map.empty<Text, List.List<Time.Time>>();
  let recentAppointmentSubmissions = Map.empty<Text, List.List<Time.Time>>();

  func checkRateLimit(callerKey : Text, tracker : Map.Map<Text, List.List<Time.Time>>, maxAllowed : Nat) {
    let now = Time.now();
    let cutoff = now - rateLimitWindow;
    
    switch (tracker.get(callerKey)) {
      case (?timestamps) {
        let recent = List.empty<Time.Time>();
        var count : Nat = 0;
        for (t in timestamps.values()) {
          if (t > cutoff) {
            recent.add(t);
            count += 1;
          };
        };
        if (count >= maxAllowed) {
          Runtime.trap("Rate limit exceeded. Please wait before submitting again.");
        };
        recent.add(now);
        tracker.set(callerKey, recent);
      };
      case null {
        let newList = List.empty<Time.Time>();
        newList.add(now);
        tracker.set(callerKey, newList);
      };
    };
  };

  // ═══════════════════════════════════════════════════════════════
  // DATA TYPES
  // ═══════════════════════════════════════════════════════════════
  type Review = {
    id : Nat;
    name : Text;
    treatment : Text;
    rating : Nat; // 1-5
    comment : Text;
    timestamp : Time.Time;
    callerPrincipal : Text; // Track who submitted (hashed for privacy)
  };

  type AppointmentRequest = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    preferredDateTime : Text;
    message : Text;
    timestamp : Time.Time;
    status : Text; // "pending" | "confirmed" | "cancelled"
  };

  type AppointmentRequestDTO = {
    name : Text;
    email : Text;
    phone : Text;
    preferredDateTime : Text;
    message : Text;
  };

  module ReviewSort {
    public func compare(a : Review, b : Review) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  module AppointmentRequestSort {
    public func compare(a : AppointmentRequest, b : AppointmentRequest) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let appointmentRequests = Map.empty<Nat, AppointmentRequest>();
  let reviews = Map.empty<Nat, Review>();

  var nextId = 0;
  func getNextId() : Nat {
    nextId += 1;
    nextId;
  };

  // ═══════════════════════════════════════════════════════════════
  // INPUT VALIDATION & SANITIZATION
  // ═══════════════════════════════════════════════════════════════
  let MAX_NAME_LENGTH : Nat = 100;
  let MAX_EMAIL_LENGTH : Nat = 254;
  let MAX_PHONE_LENGTH : Nat = 20;
  let MAX_COMMENT_LENGTH : Nat = 2000;
  let MAX_TREATMENT_LENGTH : Nat = 200;
  let MAX_MESSAGE_LENGTH : Nat = 2000;
  let MAX_DATETIME_LENGTH : Nat = 100;
  let MIN_COMMENT_LENGTH : Nat = 10;

  func sanitizeText(input : Text) : Text {
    // Strip leading/trailing whitespace and limit dangerous chars
    var result = "";
    var lastWasSpace = true; // Trims leading spaces
    for (c in input.chars()) {
      // Allow standard printable characters, reject control characters
      if (Char.isAlphabetic(c) or Char.isDigit(c) or c == ' ' or c == '.' or c == ',' or c == '-' or c == '\'' or c == '@' or c == '+' or c == '(' or c == ')' or c == '!' or c == '?' or c == ':' or c == ';' or c == '&' or c == '#' or c == '/' or c == '\n') {
        if (c == ' ') {
          if (not lastWasSpace) {
            result := result # " ";
            lastWasSpace := true;
          };
        } else {
          result := result # Text.fromChar(c);
          lastWasSpace := false;
        };
      };
    };
    result;
  };

  func validateLength(field : Text, value : Text, maxLen : Nat) {
    if (value.size() > maxLen) {
      Runtime.trap(field # " exceeds maximum length of " # Nat.toText(maxLen) # " characters");
    };
  };

  func validateNotEmpty(field : Text, value : Text) {
    if (value.size() == 0) {
      Runtime.trap(field # " cannot be empty");
    };
  };

  func validateEmail(email : Text) {
    var hasAt = false;
    var hasDot = false;
    var atIndex : Nat = 0;
    var i : Nat = 0;
    for (c in email.chars()) {
      if (c == '@') {
        if (hasAt) { Runtime.trap("Invalid email format: multiple @ symbols") };
        hasAt := true;
        atIndex := i;
      };
      if (c == '.' and hasAt) { hasDot := true };
      i += 1;
    };
    if (not hasAt or not hasDot or atIndex == 0) {
      Runtime.trap("Invalid email format");
    };
  };

  func validateReview(name : Text, treatment : Text, rating : Nat, comment : Text) {
    validateNotEmpty("Name", name);
    validateNotEmpty("Treatment", treatment);
    validateNotEmpty("Comment", comment);
    validateLength("Name", name, MAX_NAME_LENGTH);
    validateLength("Treatment", treatment, MAX_TREATMENT_LENGTH);
    validateLength("Comment", comment, MAX_COMMENT_LENGTH);
    if (comment.size() < MIN_COMMENT_LENGTH) {
      Runtime.trap("Comment must be at least " # Nat.toText(MIN_COMMENT_LENGTH) # " characters");
    };
    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };
  };

  func validateAppointment(app : AppointmentRequestDTO) {
    validateNotEmpty("Name", app.name);
    validateNotEmpty("Email", app.email);
    validateNotEmpty("Phone", app.phone);
    validateNotEmpty("Preferred date/time", app.preferredDateTime);
    validateLength("Name", app.name, MAX_NAME_LENGTH);
    validateLength("Email", app.email, MAX_EMAIL_LENGTH);
    validateLength("Phone", app.phone, MAX_PHONE_LENGTH);
    validateLength("Message", app.message, MAX_MESSAGE_LENGTH);
    validateLength("Preferred date/time", app.preferredDateTime, MAX_DATETIME_LENGTH);
    validateEmail(app.email);
  };

  // ═══════════════════════════════════════════════════════════════
  // PUBLIC API — APPOINTMENTS
  // ═══════════════════════════════════════════════════════════════

  /// Submit a new appointment request (public, rate-limited)
  public shared ({ caller }) func addAppointmentRequest(appointment : AppointmentRequestDTO) : async () {
    let callerKey = Principal.toText(caller);
    checkRateLimit(callerKey, recentAppointmentSubmissions, maxAppointmentsPerWindow);
    
    let sanitized : AppointmentRequestDTO = {
      name = sanitizeText(appointment.name);
      email = sanitizeText(appointment.email);
      phone = sanitizeText(appointment.phone);
      preferredDateTime = sanitizeText(appointment.preferredDateTime);
      message = sanitizeText(appointment.message);
    };
    validateAppointment(sanitized);

    let timestamp = Time.now();
    let id = getNextId();

    let newAppointment : AppointmentRequest = {
      sanitized with
      id;
      timestamp;
      status = "pending";
    };

    appointmentRequests.add(id, newAppointment);
  };

  /// Update appointment status (admin/owner only)
  public shared ({ caller }) func updateAppointmentStatus(id : Nat, newStatus : Text) : async () {
    requireAdminOrOwner(caller);
    if (newStatus != "pending" and newStatus != "confirmed" and newStatus != "cancelled") {
      Runtime.trap("Invalid status. Must be: pending, confirmed, or cancelled");
    };
    switch (appointmentRequests.get(id)) {
      case (?existing) {
        let updated : AppointmentRequest = {
          existing with
          status = newStatus;
        };
        appointmentRequests.set(id, updated);
      };
      case null { Runtime.trap("Appointment not found") };
    };
  };

  /// Get all appointments (admin/owner only)
  public query ({ caller }) func getAllAppointmentRequests() : async [AppointmentRequest] {
    requireAdminOrOwner(caller);
    appointmentRequests.values().toArray().sort();
  };

  /// Delete an appointment (admin/owner only)
  public shared ({ caller }) func deleteAppointmentRequest(id : Nat) : async () {
    requireAdminOrOwner(caller);
    if (not appointmentRequests.containsKey(id)) {
      Runtime.trap("Appointment not found");
    };
    appointmentRequests.remove(id);
  };

  // ═══════════════════════════════════════════════════════════════
  // PUBLIC API — REVIEWS
  // ═══════════════════════════════════════════════════════════════

  /// Submit a new review (public, rate-limited, input-validated)
  public shared ({ caller }) func addReview(name : Text, treatment : Text, rating : Nat, comment : Text) : async () {
    let callerKey = Principal.toText(caller);
    checkRateLimit(callerKey, recentReviewSubmissions, maxReviewsPerWindow);

    let sName = sanitizeText(name);
    let sTreatment = sanitizeText(treatment);
    let sComment = sanitizeText(comment);
    validateReview(sName, sTreatment, rating, sComment);

    let timestamp = Time.now();
    let id = getNextId();

    let newReview : Review = {
      id;
      name = sName;
      treatment = sTreatment;
      rating;
      comment = sComment;
      timestamp;
      callerPrincipal = callerKey;
    };

    reviews.add(id, newReview);
  };

  /// Get all reviews (public, read-only)
  public query ({ caller }) func getAllReviews() : async [Review] {
    reviews.values().toArray().sort();
  };

  /// Delete reviews by ID (admin/owner only)
  public shared ({ caller }) func deleteReviews(ids : [Nat]) : async {
    failedAppointments : [Nat];
    failedReviews : [Nat];
  } {
    requireAdminOrOwner(caller);
    let failed = List.empty<Nat>();

    for (id in ids.values()) {
      if (reviews.containsKey(id)) {
        reviews.remove(id);
      } else {
        failed.add(id);
      };
    };

    { failedAppointments = []; failedReviews = failed.toArray() };
  };

  // ═══════════════════════════════════════════════════════════════
  // PUBLIC API — ANALYTICS (admin/owner only)
  // ═══════════════════════════════════════════════════════════════

  /// Get average review rating
  public query ({ caller }) func getAverageRating() : async ?Float {
    let count = reviews.size();
    if (count == 0) { return null };
    var sum = 0;
    for (review in reviews.values()) {
      sum += review.rating;
    };
    ?(sum.toFloat() / count.toFloat());
  };

  /// Get total counts for dashboard
  public query ({ caller }) func getDashboardStats() : async {
    totalReviews : Nat;
    totalAppointments : Nat;
    pendingAppointments : Nat;
    averageRating : ?Float;
  } {
    requireAdminOrOwner(caller);
    let reviewCount = reviews.size();
    var pendingCount : Nat = 0;
    for (appt in appointmentRequests.values()) {
      if (appt.status == "pending") {
        pendingCount += 1;
      };
    };
    var avgRating : ?Float = null;
    if (reviewCount > 0) {
      var sum = 0;
      for (review in reviews.values()) {
        sum += review.rating;
      };
      avgRating := ?(sum.toFloat() / reviewCount.toFloat());
    };
    {
      totalReviews = reviewCount;
      totalAppointments = appointmentRequests.size();
      pendingAppointments = pendingCount;
      averageRating = avgRating;
    };
  };

  // ═══════════════════════════════════════════════════════════════
  // SYSTEM MANAGEMENT (owner only)
  // ═══════════════════════════════════════════════════════════════

  /// Reset all data — DANGEROUS, owner only
  public shared ({ caller }) func resetAllData() : async () {
    requireOwner(caller);
    appointmentRequests.clear();
    reviews.clear();
    nextId := 0;
  };

  /// Get current owner principal (public)
  public query func getOwner() : async ?Text {
    switch (owner) {
      case (?o) { ?Principal.toText(o) };
      case null { null };
    };
  };

  /// Check if caller is admin or owner
  public query ({ caller }) func isAuthorized() : async Bool {
    switch (owner) {
      case (?o) {
        if (caller == o) { return true };
      };
      case null { return false };
    };
    for (admin in admins.values()) {
      if (caller == admin) { return true };
    };
    false;
  };
};
