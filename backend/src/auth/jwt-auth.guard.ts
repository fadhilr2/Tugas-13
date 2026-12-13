import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Guard yang memakai JwtStrategy: request tanpa token Bearer valid ditolak 401.
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
