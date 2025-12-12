import { Component, Output, EventEmitter } from '@angular/core';
import { LanguageService } from '../language.service';

interface Friend {
  id: number;
  name: string | null;
  amount: number;
  isOpen?: boolean;
}

@Component({
  selector: 'app-order-split',
  templateUrl: './order-split.component.html',
  styleUrls: ['./order-split.component.css']
})
export class OrderSplitComponent {
  isSplitActive = false;
  totalAmount = 438.90; // Mocked total amount
  myShare = 0;

  participants: Friend[] = [];

  // Mock list of friends from user request
  allFriends = [
    'Chewbacca', 'Han Solo', 'Leia Organa Solo', 'Luke Skywalker'
  ];

  constructor(public languageService: LanguageService) {
    this.calculateSplit();
  }

  toggleSplit(isActive: boolean) {
    this.isSplitActive = isActive;
    console.log("isActive", this.isSplitActive);
    if (isActive) {
      // Initialize with just me
      this.participants = [];
      this.calculateSplit();
    }
  }

  addFriend() {
    this.participants.push({ id: Date.now(), name: null, amount: 0 });
    this.calculateSplit();
  }

  removeFriend(index: number) {
    this.participants.splice(index, 1);
    this.calculateSplit();
  }

  @Output() splitProcessing = new EventEmitter<boolean>();

  selectFriend(participant: Friend, name: string) {
    // Simulate HTTP request start
    this.splitProcessing.emit(true);

    setTimeout(() => {
      participant.name = name;
      this.calculateSplit();
      // Simulate HTTP request end
      this.splitProcessing.emit(false);
    }, 300);
  }

  calculateSplit() {
    const totalParticipants = this.participants.filter(p => p.name).length + 1; // Me + named friends
    // If a friend line exists but has no name, should it count? 
    // User request: "Once a new friend is added thier name is added... The payment is split between all participents."
    // Assuming only selected friends count.

    // Actually, "After clicking this button a new row is added... which contains a button 'choose friend'... Once a new friend is added thier name is added... The payment is split between all participents."
    // Maybe "participants" implies "named friends".
    // I'll count myself + named friends.

    const count = 1 + this.participants.filter(p => p.name !== null).length;
    const share = this.totalAmount / count;

    this.myShare = parseFloat(share.toFixed(2));
    this.participants.forEach(p => {
      if (p.name) {
        p.amount = parseFloat(share.toFixed(2));
      } else {
        p.amount = 0;
      }
    });
  }

  getAvailableFriends(): string[] {
    const selectedNames = this.participants.map(p => p.name).filter(n => n !== null);
    return this.allFriends.filter(f => !selectedNames.includes(f));
  }

  canAddFriend(): boolean {
    // Can add only if all current participants have a name assigned
    return this.participants.every(p => p.name !== null);
  }
}
