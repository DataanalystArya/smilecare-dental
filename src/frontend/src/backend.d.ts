import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AppointmentRequestDTO {
    name: string;
    email: string;
    preferredDateTime: string;
    message: string;
    phone: string;
}
export interface AppointmentRequest {
    id: bigint;
    name: string;
    email: string;
    preferredDateTime: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export type Time = bigint;
export interface Review {
    id: bigint;
    name: string;
    treatment: string;
    comment: string;
    timestamp: Time;
    rating: bigint;
}
export interface backendInterface {
    addAppointmentRequest(appointment: AppointmentRequestDTO): Promise<void>;
    addReview(name: string, treatment: string, rating: bigint, comment: string): Promise<void>;
    deleteAppointmentRequest(id: bigint): Promise<void>;
    deleteReviews(ids: Array<bigint>): Promise<{
        failedReviews: Array<bigint>;
        failedAppointments: Array<bigint>;
    }>;
    getAllAppointmentRequests(): Promise<Array<AppointmentRequest>>;
    getAllReviews(): Promise<Array<Review>>;
    getAverageRating(): Promise<number | null>;
    resetAllData(): Promise<void>;
}
