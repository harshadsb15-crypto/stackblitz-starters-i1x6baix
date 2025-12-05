import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { CategoriesSidebarComponent } from '../categories-sidebar/categories-sidebar.component';
import { RewardCardComponent } from '../reward-card/reward-card.component';
import { RewardsService } from '../../services/rewards.service';
import { Reward } from '../../models/reward.model';

@Component({
  selector: 'app-rewards-listing',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    FooterComponent,
    SearchBarComponent,
    CategoriesSidebarComponent,
    RewardCardComponent,
  ],
  templateUrl: './rewards-listing.component.html',
  styleUrl: './rewards-listing.component.css',
})
export class RewardsListingComponent implements OnInit {
  rewards: Reward[] = [];
  isSortPanelOpen = false;

  constructor(private rewardsService: RewardsService) {}

  ngOnInit(): void {
    this.rewardsService.rewards$.subscribe((rewards) => {
      this.rewards = rewards;
    });
  }

  onSearch(searchTerm: string): void {
    this.rewardsService.searchRewards(searchTerm);
  }

  onSort(sortOrder: 'asc' | 'desc'): void {
    this.rewardsService.sortRewards(sortOrder);
  }

  openSortPanel(): void {
    this.isSortPanelOpen = true;
  }

  closeSortPanel(): void {
    this.isSortPanelOpen = false;
  }

  get resultsCount(): number {
    return this.rewards.length;
  }
}
