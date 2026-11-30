export default interface IProfile {
  username: string;
  phoneNumber: string;
  dateOfBirth: Date;
  gender: string;
  address: string;
  occupation?: string;
  emergencyContactName?: string;
  emergencyContactNumber?: string;
}
