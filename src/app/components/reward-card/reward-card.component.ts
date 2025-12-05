import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Reward } from '../../models/reward.model';

@Component({
  selector: 'app-reward-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reward-card.component.html',
  styleUrl: './reward-card.component.css'
})
export class RewardCardComponent {
  @Input() reward!: Reward;

  get displayImage(): string {
    return this.reward.display_img_url || 'https://via.placeholder.com/300x200?text=No+Image';
  }

  get isOutOfStock(): boolean {
    return this.reward.quantity === 0;
  }

  get isHighDemand(): boolean {
    return this.reward.quantity !== null &&
           this.reward.quantity > 0 &&
           this.reward.quantity <= this.reward.low_quantity;
  }

  get formattedDate(): string {
    const date = new Date(this.reward.valid_until);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }
}
