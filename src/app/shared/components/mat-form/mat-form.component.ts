import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-mat-form',
  templateUrl: './mat-form.component.html',
  styleUrls: ['./mat-form.component.scss']
})
export class MatFormComponent implements OnInit {

  @ViewChild('libraryForm') libraryForm!:NgForm
  constructor(private snackBar:MatSnackBar) { }

  ngOnInit(): void {
  }

  onAddBook(){
    
  }

}
