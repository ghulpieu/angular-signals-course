import { NgClass } from '@angular/common';
import { Component } from '@angular/core';

import { MessagesService } from './messages-service';

@Component({
  selector: 'messages',
  styleUrl: './messages.scss',
  templateUrl: './messages.html',
  imports: [NgClass],
})
export class Messages {}
