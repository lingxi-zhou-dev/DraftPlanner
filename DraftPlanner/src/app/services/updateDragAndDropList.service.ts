// This service allow the search panel players to be added/deleted to the drag and drop list
// Also allows communication between drag and drop and backup list
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { DraftOptionsInterface } from '../draft-options.interface';

@Injectable({ providedIn: 'root' })
export class updateDragAndDropListService {
    // pickSource is a BehaviorSubject from RxJS
    // It holds the current list of draft picks (initially []).
    // A behavior subject can sotre the current value and notify the subscribers whenever the value changes
    private picksSource = new BehaviorSubject<DraftOptionsInterface[]>([]);
    //picks$ is a stream you can subscribe to in your components.
    picks$ = this.picksSource.asObservable();

    private backupSource = new BehaviorSubject<DraftOptionsInterface[]>([]);
    backup$ = this.backupSource.asObservable();


    addPick(pick: DraftOptionsInterface) {
        const current = this.picksSource.value;
        if (!current.includes(pick)) {
            // Add new value to list -> all subscribers get the picks
            this.picksSource.next([...current, pick]);
        }
    }

    removePick(playerId: number) {
        this.picksSource.next(
          this.picksSource.value.filter(p => p.player_id !== playerId)
        );
      }

    moveToBackup(pick: DraftOptionsInterface) {
        // Remove from main picks
        this.removePick(pick.player_id);
      
        // Only add to backup if not already there
        const backup = this.backupSource.value;
        if (!backup.some(p => p.player_id === pick.player_id)) {
          this.backupSource.next([...backup, pick]);
        }
    }
        

    // Restore from backup
    restoreFromBackup(pick: DraftOptionsInterface) {
        this.backupSource.next(this.backupSource.value.filter(p => p.player_id !== pick.player_id));
        this.addPick(pick);
    }
    
    reorderPicks(newOrder: DraftOptionsInterface[]) {
        this.picksSource.next([...newOrder]);
    }
      
}
