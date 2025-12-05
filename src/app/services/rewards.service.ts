import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Reward } from '../models/reward.model';

@Injectable({
  providedIn: 'root'
})
export class RewardsService {
  private rewardsData: Reward[] = [
    {
      pk: 1,
      name: 'Best reward',
      points: 100,
      display_img_url: 'https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg',
      quantity: 50,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 10
    },
    {
      pk: 2,
      name: 'Daily Farm $20',
      points: 200,
      display_img_url: 'https://images.pexels.com/photos/4439444/pexels-photo-4439444.jpeg',
      quantity: 30,
      valid_until: '2024-10-05T00:00:00',
      low_quantity: 15
    },
    {
      pk: 3,
      name: 'Geo10 $5 (Code + PIN) together',
      points: 150,
      display_img_url: 'https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg',
      quantity: 5,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 10
    },
    {
      pk: 4,
      name: 'Allen Solly',
      points: 500,
      display_img_url: 'https://images.pexels.com/photos/1850595/pexels-photo-1850595.jpeg',
      quantity: 25,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 10
    },
    {
      pk: 5,
      name: 'Amazon Gift Card',
      points: 300,
      display_img_url: 'https://images.pexels.com/photos/5632382/pexels-photo-5632382.jpeg',
      quantity: 100,
      valid_until: '2025-01-15T00:00:00',
      low_quantity: 20
    },
    {
      pk: 6,
      name: 'Grab $10',
      points: 160,
      display_img_url: 'https://images.pexels.com/photos/4386326/pexels-photo-4386326.jpeg',
      quantity: 180,
      valid_until: '2025-12-31T00:00:00',
      low_quantity: 30
    },
    {
      pk: 7,
      name: 'Decathlon HKD200',
      points: 500,
      display_img_url: 'https://images.pexels.com/photos/3621954/pexels-photo-3621954.jpeg',
      quantity: 200,
      valid_until: '2025-06-28T00:00:00',
      low_quantity: 50
    },
    {
      pk: 8,
      name: 'Demo reward for Purchase Price',
      points: 200,
      display_img_url: '',
      quantity: 3,
      valid_until: '2024-11-30T00:00:00',
      low_quantity: 10
    },
    {
      pk: 9,
      name: 'Cafe Coffee Day E-Gift Card Rs 100',
      points: 100,
      display_img_url: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg',
      quantity: 60,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 15
    },
    {
      pk: 10,
      name: 'Peter England E-Gift Card Rs 1000',
      points: 800,
      display_img_url: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg',
      quantity: 80,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 20
    },
    {
      pk: 11,
      name: 'Swiggy Gift Card',
      points: 250,
      display_img_url: 'https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg',
      quantity: 120,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 25
    },
    {
      pk: 12,
      name: 'Teddy Bear',
      points: 180,
      display_img_url: 'https://images.pexels.com/photos/207891/pexels-photo-207891.jpeg',
      quantity: 0,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 10
    },
    {
      pk: 13,
      name: 'Software Testing Course',
      points: 1000,
      display_img_url: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
      quantity: 15,
      valid_until: '2025-03-31T00:00:00',
      low_quantity: 5
    },
    {
      pk: 14,
      name: 'Test UG1 DO NOT CHANGE REDEMPTION SETTINGS',
      points: 80,
      display_img_url: '',
      quantity: 90,
      valid_until: '2024-05-10T00:00:00',
      low_quantity: 20
    },
    {
      pk: 15,
      name: 'ygjng demo barcode',
      points: 100,
      display_img_url: '',
      quantity: 100,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 15
    }
  ];

  private rewardsSubject = new BehaviorSubject<Reward[]>(this.rewardsData);
  public rewards$: Observable<Reward[]> = this.rewardsSubject.asObservable();

  constructor() {}

  getRewards(): Reward[] {
    return this.rewardsData;
  }

  searchRewards(searchTerm: string): void {
    if (!searchTerm) {
      this.rewardsSubject.next(this.rewardsData);
      return;
    }

    const filtered = this.rewardsData.filter(reward =>
      reward.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    this.rewardsSubject.next(filtered);
  }

  sortRewards(sortOrder: 'asc' | 'desc'): void {
    const currentRewards = this.rewardsSubject.value;
    const sorted = [...currentRewards].sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });
    this.rewardsSubject.next(sorted);
  }

  resetRewards(): void {
    this.rewardsSubject.next(this.rewardsData);
  }
}
