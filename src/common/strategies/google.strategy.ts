import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Profile } from 'passport';
import { AuthService } from '../../auth/auth.service';
import { Strategy as GoogleStrategyLib } from 'passport-google-oauth20';

@Injectable()
export class GoogleStrategy extends PassportStrategy(
  GoogleStrategyLib,
  'google',
) {
  constructor(private authService: AuthService) {
    super({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: 'http://localhost:3000/auth/google/callback',
      scope: ['email', 'profile'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile) {
    const user = await this.authService.validateGoogleUser(profile);
    if (!user) {
      throw new UnauthorizedException('Google authentication failed');
    }
    // Extend the user object to include accessToken and refreshToken
    return {
      ...user,
      accessToken,
      refreshToken,
    };
  }
}
