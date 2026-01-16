import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { DraftOptionsComponent } from '../draft-options/draft-options.component';
import { DraftOptionsInterface } from '../../draft-options.interface';
import { updateDragAndDropListService } from '../../services/updateDragAndDropList.service';
import { DataLoaderService } from '../../services/data-loader.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollingModule, DraftOptionsComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchComponent implements OnInit {
  draftOptionList: DraftOptionsInterface[] = [];
  filteredDraftOptions: DraftOptionsInterface[] = [];
  currentPicks: DraftOptionsInterface[] = [];
  selectedPosition: string = '';
  selectedName: string = '';
  isLoading = true;

  constructor(
    private draftService: updateDragAndDropListService,
    private dataLoaderService: DataLoaderService,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // subscribe so we always know which players are selected
    this.draftService.picks$.subscribe(picks => {
      this.currentPicks = picks;
      this.cdr.markForCheck();
    });
  }

  ngOnInit(): void {
    // Only load data on the client side (not during SSR)
    if (isPlatformBrowser(this.platformId)) {
      this.loadPlayerData();
    }
  }

  private loadPlayerData(): void {
    this.isLoading = true;
    // CHOOSE YOUR DATA SOURCE:
    // 1. Sleeper API (ACTIVE) - Live, all ~1,200 players, free, no rate limits
    //this.dataLoaderService.loadAllPlayerDataFromSleeper().subscribe({
    
    // 2. Static CSV (BACKUP) - Local offline data, 300 players, stale but reliable
     this.dataLoaderService.loadAllPlayerData().subscribe({
    
    // 3. Tank01 API (LIMITED) - Sample of 8 players only, rate limited
    // this.dataLoaderService.loadAllPlayerDataFromAPI().subscribe({
    
      next: (data) => {
        this.draftOptionList = data;
        this.filteredDraftOptions = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error loading player data:', error);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  /**
   * Refresh player data from Sleeper API
   * Call this during draft to update ADP rankings and stats
   */
  refreshPlayerData(): void {
    this.loadPlayerData();
  }

  filterByName(name: string): void {
    this.selectedName = name;
    this.applyFilters();
  }

  filterByPosition(position: string): void {
    this.selectedPosition = position;
    this.applyFilters();
  }

  private applyFilters(): void {
    let filtered = this.draftOptionList;

    // Apply position filter
    if (this.selectedPosition) {
      filtered = filtered.filter(option => option.position === this.selectedPosition);
    }

    // Apply name filter
    const search = this.selectedName.trim().toLowerCase();
    if (search) {
      filtered = filtered.filter(option =>
        option.player_name.toLowerCase().includes(search)
      );
    }

    this.filteredDraftOptions = filtered;
    this.cdr.markForCheck();
  }

  /**
   * TrackBy function for *ngFor to improve rendering performance
   * Prevents re-rendering of player items that haven't changed
   */
  trackByPlayerId(index: number, player: DraftOptionsInterface): number {
    return player.player_id;
  }

  addOption(option: DraftOptionsInterface): void {
    this.draftService.addPick(option);
  }

  removeOption(option: DraftOptionsInterface): void {
    this.draftService.removePick(option.player_id);
  }

  isSelected(option: DraftOptionsInterface): boolean {
    return this.currentPicks.some(p => p.player_id === option.player_id);
  }
}
