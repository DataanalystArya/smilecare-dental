import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Order "mo:core/Order";

import List "mo:core/List";


actor {
  type Review = {
    id : Nat;
    name : Text;
    treatment : Text;
    rating : Nat; // 1-5
    comment : Text;
    timestamp : Time.Time;
  };

  type AppointmentRequest = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    preferredDateTime : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type AppointmentRequestDTO = {
    name : Text;
    email : Text;
    phone : Text;
    preferredDateTime : Text;
    message : Text;
  };

  module Review {
    public func compare(a : Review, b : Review) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  module AppointmentRequest {
    public func compare(a : AppointmentRequest, b : AppointmentRequest) : Order.Order {
      Int.compare(b.timestamp, a.timestamp); // Newest first
    };
  };

  let appointmentRequests = Map.empty<Nat, AppointmentRequest>();
  let reviews = Map.empty<Nat, Review>();

  var nextId = 0;
  func getNextId() : Nat {
    nextId += 1;
    nextId;
  };

  func validateReview(name : Text, treatment : Text, rating : Nat, comment : Text) {
    if (name.size() == 0 or treatment.size() == 0 or comment.size() == 0) {
      Runtime.trap("Incomplete review data");
    };
    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1-5");
    };
  };

  func validateAppointment(app : AppointmentRequestDTO) {
    if (app.name.size() == 0 or app.email.size() == 0 or app.phone.size() == 0) {
      Runtime.trap("Incomplete appointment data");
    };
  };

  public shared ({ caller }) func addAppointmentRequest(appointment : AppointmentRequestDTO) : async () {
    validateAppointment(appointment);

    let timestamp = Time.now();
    let id = getNextId();

    let newAppointment : AppointmentRequest = {
      appointment with
      id;
      timestamp;
    };

    appointmentRequests.add(id, newAppointment);
  };

  public shared ({ caller }) func addReview(name : Text, treatment : Text, rating : Nat, comment : Text) : async () {
    validateReview(name, treatment, rating, comment);

    let timestamp = Time.now();
    let id = getNextId();

    let newReview : Review = {
      id;
      name;
      treatment;
      rating;
      comment;
      timestamp;
    };

    reviews.add(id, newReview);
  };

  public query ({ caller }) func getAllAppointmentRequests() : async [AppointmentRequest] {
    appointmentRequests.values().toArray().sort();
  };

  public query ({ caller }) func getAllReviews() : async [Review] {
    reviews.values().toArray().sort();
  };

  public shared ({ caller }) func deleteAppointmentRequest(id : Nat) : async () {
    if (not appointmentRequests.containsKey(id)) {
      Runtime.trap("Appointment not found");
    };
    appointmentRequests.remove(id);
  };

  public shared ({ caller }) func deleteReviews(ids : [Nat]) : async {
    failedAppointments : [Nat];
    failedReviews : [Nat];
  } {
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

  public query ({ caller }) func getAverageRating() : async ?Float {
    let count = reviews.size();
    if (count == 0) { return null };
    var sum = 0;
    for (review in reviews.values()) {
      sum += review.rating;
    };
    ?(sum.toFloat() / count.toFloat());
  };

  public shared ({ caller }) func resetAllData() : async () {
    appointmentRequests.clear();
    reviews.clear();
    nextId := 0;
  };
};

