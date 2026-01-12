import database from '@react-native-firebase/database';

export type User = {
  id: string;
  name: string;
  password: string;
  email: string;
  phoneNumber: number;
  dateOfBirth: Date;
  createAt: Date;
  upDateAt: Date;
  status: boolean;
};

export class UserService {
  private static ref = database().ref(`/users`);

  //CREATE
  static async create(
    name: string,
    password: string,
    email: string,
    phoneNumber: number,
    dateOfBirth: number,
  ): Promise<any> {
    const newRef = this.ref.push();
    await newRef.set({
      name,
      password,
      email,
      phoneNumber,
      dateOfBirth,
      createAt: Date.now(),
      upDateAt: Date.now(),
      status: true,
    });
    return newRef.key!;
  }

  //Check trùng Email
  static async isEmailExists(email: string): Promise<boolean> {
    const normalizedEmail = email.trim().toLowerCase(); // chuẩn hóa khoảng trắng và chữ hoa

    const snapshot = await this.ref //gọi db users
      .orderByChild('email') // duyệt qua tất cả bản ghi trong users
      .equalTo(normalizedEmail) // lọc users có email = normalizedEmail
      .once('value'); // đọc 1 lần
    return snapshot.exists();
  }

  //LOGIN
  static async login(email: string, password: string): Promise<User> {
    const normalizedEmail = email.trim().toLowerCase(); // chuẩn hóa khoảng trắng và chữ hoa

    const snapshot = await this.ref //gọi db users
      .orderByChild('email') // duyệt qua tất cả bản ghi trong users
      .equalTo(normalizedEmail) // lọc users có email = normalizedEmail
      .once('value'); // đọc 1 lần

    if (!snapshot.exists()) {
      throw new Error('EMAIL_NOT_FOUND');
    }

    const data = snapshot.val();
    const userId = Object.keys(data)[0];
    const user = data[userId];

    if (user.password !== password) {
      throw new Error('INVALID_PASSWORD');
    }

    if (user.status === false) {
      throw new Error('USER_DISABLED');
    }

    return {
      id: userId,
      ...user,
    };
  }
}

export function isValidEmail(email: string): boolean {
  if (!email) return false;

  const value = email.trim();

  const regex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

  return regex.test(value);
}

// ndhj mzmx azyl yjmd
