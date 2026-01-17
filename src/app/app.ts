import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TontineService } from './tontine.service';
import { Participant, Draw } from './models/tontine.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styles: [`
    :root {
      --primary: #818cf8; /* Lighter primary */
      --secondary: #c084fc; /* Lighter secondary */
      --accent: #fb7185; /* Lighter accent */
      --bg-dark: #1e293b; /* Lighter dark background */
      --card-bg: rgba(51, 65, 85, 0.95); /* More opaque and lighter card bg */
      --text: #ffffff;
      --text-dim: #e2e8f0; /* Much lighter dim text */
      --input-bg: rgba(30, 41, 59, 0.8);
    }

    .tontine-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
      color: var(--text);
      font-family: 'Outfit', sans-serif;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    header {
      text-align: center;
      margin-bottom: 3rem;
      animation: fadeInDown 0.8s ease-out;
    }

    h1 {
      font-size: 3rem;
      font-weight: 800;
      background: linear-gradient(to right, #a5b4fc, #e879f9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 0.5rem;
      text-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }

    .subtitle {
      color: var(--text-dim);
      font-size: 1.2rem;
      font-weight: 500;
    }

    /* ... grid styles ... */
    .main-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      max-width: 1200px;
      width: 100%;
    }

    .glass-card {
      background: var(--card-bg);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 24px;
      padding: 2rem;
      box-shadow: 0 20px 40px -4px rgba(0, 0, 0, 0.4);
      transition: transform 0.3s ease;
    }

    .glass-card:hover {
      transform: translateY(-5px);
    }

    .card-title {
      font-size: 1.6rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: #ffffff;
      text-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }

    .badge {
      padding: 0.35rem 0.85rem;
      border-radius: 999px;
      font-size: 0.9rem;
      font-weight: 700;
    }

    .badge-primary { background: rgba(129, 140, 248, 0.25); color: #a5b4fc; border: 1px solid rgba(129, 140, 248, 0.3); }
    .badge-success { background: rgba(74, 222, 128, 0.25); color: #4ade80; border: 1px solid rgba(74, 222, 128, 0.3); }

    /* Form Styles */
    .form-group {
      margin-bottom: 1.5rem;
    }

    label {
      display: block;
      margin-bottom: 0.6rem;
      color: #ffffff; /* Pure white labels */
      font-size: 1rem;
      font-weight: 600;
    }

    input {
      width: 100%;
      background: var(--input-bg);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 0.9rem 1rem;
      color: #c084fc;
      font-size: 1.1rem;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    input:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 4px rgba(129, 140, 248, 0.25);
      background: rgba(30, 41, 59, 1);
    }

    .btn {
      width: 100%;
      padding: 0.75rem 1.5rem;
      border-radius: 12px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
      border: none;
      font-size: 1rem;
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      filter: brightness(1.1);
      transform: scale(1.02);
    }

    .btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-draw {
      background: linear-gradient(135deg, #f43f5e, #fb7185);
      margin-top: 1rem;
    }

    /* List Styles */
    .list {
      list-style: none;
      padding: 0;
    }

    .list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      animation: fadeIn 0.5s ease-out;
    }

    .list-item:last-child { border-bottom: none; }

    .participant-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: linear-gradient(135deg, #475569, #1e293b);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      color: white;
    }

    .name { 
      font-weight: 600; 
      color: #c084fc;
    }
    .history-row {
      color: #c084fc;
    }
    /* History & Stats */
    .history-card { grid-column: span 2; }

    .table-container {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }

    th {
      text-align: left;
      color: #e2e8f0; /* Lighter header text */
      font-weight: 700; /* Bolder */
      padding: 1rem;
      border-bottom: 2px solid rgba(255, 255, 255, 0.1);
      letter-spacing: 0.05em;
    }

    td {
      padding: 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 1.05rem; /* Larger text */
    }

    .amount { font-family: 'Mono', monospace; color: #4ade80; font-weight: 700; }

    @keyframes fadeInDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateX(-10px); }
      to { opacity: 1; transform: translateX(0); }
    }

    /* ========================================
       RESPONSIVE DESIGN - Mobile First Approach
       ======================================== */
    
    /* Tablet and below (< 968px) */
    @media (max-width: 968px) {
      .main-grid { 
        grid-template-columns: 1fr; 
        gap: 1.5rem;
      }
      .history-card { grid-column: span 1; }
      
      h1 { font-size: 2.25rem; }
      .subtitle { font-size: 1rem; }
      
      .glass-card { 
        padding: 1.5rem; 
        border-radius: 20px;
      }
      
      .card-title { 
        font-size: 1.4rem; 
        flex-wrap: wrap;
      }
    }
    
    /* Mobile (< 600px) */
    @media (max-width: 600px) {
      .tontine-container { 
        padding: 1rem; 
      }
      
      header { margin-bottom: 2rem; }
      
      h1 { font-size: 1.75rem; }
      .subtitle { font-size: 0.9rem; }
      
      .glass-card { 
        padding: 1.25rem; 
        border-radius: 16px;
      }
      
      .card-title { 
        font-size: 1.2rem;
        gap: 0.5rem;
      }
      
      .badge {
        padding: 0.2rem 0.5rem;
        font-size: 0.7rem;
      }
      
      .form-group { margin-bottom: 1rem; }
      
      label { font-size: 0.9rem; }
      
      input { 
        padding: 0.75rem; 
        font-size: 1rem;
        border-radius: 10px;
      }
      
      .btn { 
        padding: 0.75rem 1rem; 
        font-size: 0.95rem;
        border-radius: 10px;
      }
      
      .list-item { 
        padding: 0.75rem 0.5rem;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      
      .participant-info { gap: 0.75rem; }
      
      .avatar { 
        width: 36px; 
        height: 36px; 
        border-radius: 10px;
        font-size: 0.85rem;
      }
      
      .name { font-size: 0.95rem; }
      
      /* Table responsive */
      .table-container {
        margin: 0 -0.5rem;
        padding: 0 0.5rem;
      }
      
      table { font-size: 0.85rem; }
      
      th, td { 
        padding: 0.6rem 0.4rem;
        font-size: 0.85rem;
      }
      
      th { font-size: 0.75rem; }
      
      .amount { font-size: 0.85rem; }
    }
    
    /* Very small screens (< 400px) */
    @media (max-width: 400px) {
      .tontine-container { padding: 0.75rem; }
      
      h1 { font-size: 1.5rem; }
      
      .glass-card { padding: 1rem; }
      
      .card-title { font-size: 1.1rem; }
      
      .list-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.75rem;
      }
      
      .participant-info {
        width: 100%;
      }
      
      th, td { padding: 0.5rem 0.3rem; }
    }
  `]
})
export class AppComponent implements OnInit {
  participants: Participant[] = [];
  draws: Draw[] = [];

  newParticipant = {
    firstName: '',
    lastName: ''
  };

  constructor(private tontineService: TontineService) { }

  ngOnInit() {
    this.refreshData();
  }

  refreshData() {
    this.participants = this.tontineService.getParticipants();
    this.draws = this.tontineService.getDraws();
  }

  addParticipant() {
    if (this.newParticipant.firstName && this.newParticipant.lastName) {
      try {
        this.tontineService.addParticipant({ ...this.newParticipant });
        this.newParticipant = { firstName: '', lastName: '' };
        this.refreshData();
      } catch (e: any) {
        alert(e.message);
      }
    }
  }

  performDraw() {
    try {
      this.tontineService.performDraw();
      this.refreshData();
    } catch (e: any) {
      alert(e.message);
    }
  }

  reset() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser la tontine ?')) {
      this.tontineService.resetTontine();
      this.refreshData();
    }
  }

  isParticipantDrawn(id: string): boolean {
    return this.draws.some(d => d.participantId === id);
  }

  get canDraw(): boolean {
    return this.participants.length === 5 && this.draws.length < 5;
  }

  get canShuffle(): boolean {
    return this.tontineService.canShuffle();
  }

  shuffleParticipants(): void {
    try {
      this.tontineService.shuffleParticipants();
      this.refreshData();
    } catch (e: any) {
      alert(e.message);
    }
  }
}
