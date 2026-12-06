import { ForbiddenError, UnauthorizedError } from "../../shared/AppError";
import { generateJWT } from "../../shared/jwt";
import { AuthRepository } from "./auth.repository";
import { LoginDto, RegisterDto } from "./auth.schema";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;
const DUMMY_HASH = bcrypt.hashSync("dummy-password", SALT_ROUNDS);
function hashPassword(pass: string) {
  return bcrypt.hash(pass, SALT_ROUNDS);
}
function checkPassword(enteredPassword: string, storeHash: string) {
  return bcrypt.compare(enteredPassword, storeHash);
}
export class AuthService {
  constructor(private repo: AuthRepository) {}

  async register(dto: RegisterDto) {
    const passwordHash = await hashPassword(dto.password);
    return this.repo.create({
      name: dto.name,
      email: dto.email,
      passwordHash,
    });
  }

  async login(dto: LoginDto) {

    const user = await this.repo.findByEmail(dto.email);

    const isPasswordCorrect = await checkPassword(
      dto.password,
      user?.passwordHash || DUMMY_HASH,
    );

    if (!user || !isPasswordCorrect) {
      throw new UnauthorizedError("Invalid Credentials");
    }

    if (!user.isActive) {
      throw new ForbiddenError("Inactive user");
    }

    const token = generateJWT({ sub: String(user.id), role: user.role });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }
}
