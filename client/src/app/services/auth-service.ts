import { computed, effect, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';

import { environment } from '../../environments/environment';
import { IUser } from '../models/user';

const USER_STORAGE_KEY = 'user';

@Service()
export class AuthService {}
