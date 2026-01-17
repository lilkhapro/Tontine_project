import { Injectable } from '@angular/core';
import { Participant, Draw } from './models/tontine.model';

@Injectable({
    providedIn: 'root'
})
export class TontineService {
    private readonly MONTHLY_CONTRIBUTION = 200000;
    private readonly TOTAL_PRIZE = 800000;
    private readonly MAX_PARTICIPANTS = 5;

    private participants: Participant[] = [];
    private draws: Draw[] = [];

    constructor() {
        this.loadData();
    }

    getParticipants(): Participant[] {
        return this.participants;
    }

    getDraws(): Draw[] {
        return this.draws;
    }

    addParticipant(participant: Omit<Participant, 'id'>): void {
        if (this.participants.length >= this.MAX_PARTICIPANTS) {
            throw new Error('Le nombre maximum de participants (5) est atteint.');
        }
        const newParticipant: Participant = {
            ...participant,
            id: Math.random().toString(36).substring(2, 9)
        };
        this.participants.push(newParticipant);
        this.saveData();
    }

    /**
     * Effectue le tirage mensuel en utilisant l'algorithme de Sélection Aléatoire Uniforme.
     * 
     * ALGORITHME : RANDOM UNIFORM SELECTION
     * =====================================
     * 1. Filtrer les participants éligibles (non encore tirés)
     * 2. Générer un index aléatoire avec distribution uniforme
     * 3. Sélectionner le participant à cet index
     * 
     * Propriétés :
     * - Probabilité égale : P(sélection) = 1/n pour chaque participant éligible
     * - Sans biais : chaque participant a exactement la même chance
     * - Sans répétition : les participants déjà tirés sont exclus
     * - Complexité : O(n) pour le filtrage, O(1) pour la sélection
     */
    performDraw(): Draw {
        if (this.participants.length < this.MAX_PARTICIPANTS) {
            throw new Error(`Il faut ${this.MAX_PARTICIPANTS} participants pour commencer les tirages.`);
        }

        // Étape 1 : Filtrer les participants éligibles
        const drawnParticipantIds = new Set(this.draws.map(d => d.participantId));
        const eligibleParticipants = this.participants.filter(p => !drawnParticipantIds.has(p.id));

        if (eligibleParticipants.length === 0) {
            throw new Error('Tous les tirages ont été effectués.');
        }

        // Étape 2 : Sélection Aléatoire Uniforme
        // Génère un nombre aléatoire dans [0, n-1] avec probabilité uniforme
        const selectedIndex = this.getSecureRandomIndex(eligibleParticipants.length);

        // Étape 3 : Récupérer le gagnant sélectionné
        const winner = eligibleParticipants[selectedIndex];
        const month = this.draws.length + 1;

        const draw: Draw = {
            id: this.generateUniqueId(),
            participantId: winner.id,
            participantName: `${winner.firstName} ${winner.lastName}`,
            month: month,
            amount: this.TOTAL_PRIZE,
            date: new Date()
        };

        this.draws.push(draw);
        this.saveData();
        return draw;
    }

    /**
     * Génère un index aléatoire sécurisé dans [0, max-1]
     * Utilise crypto.getRandomValues si disponible pour une meilleure entropie
     */
    private getSecureRandomIndex(max: number): number {
        if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
            const array = new Uint32Array(1);
            crypto.getRandomValues(array);
            return array[0] % max;
        }
        // Fallback vers Math.random()
        return Math.floor(Math.random() * max);
    }

    /**
     * Génère un identifiant unique
     */
    private generateUniqueId(): string {
        return Math.random().toString(36).substring(2, 9);
    }

    /**
     * Mélange les participants en utilisant l'algorithme Fisher-Yates.
     * Cet algorithme garantit une distribution uniforme et équitable.
     * Complexité: O(n), où n est le nombre de participants.
     */
    shuffleParticipants(): void {
        if (this.participants.length < this.MAX_PARTICIPANTS) {
            throw new Error(`Il faut ${this.MAX_PARTICIPANTS} participants pour mélanger la liste.`);
        }

        if (this.draws.length > 0) {
            throw new Error('Impossible de mélanger après le début des tirages.');
        }

        // Fisher-Yates (Knuth) Shuffle Algorithm
        const array = [...this.participants];
        for (let i = array.length - 1; i > 0; i--) {
            // Génère un index aléatoire entre 0 et i (inclus)
            const j = Math.floor(Math.random() * (i + 1));
            // Échange les éléments aux positions i et j
            [array[i], array[j]] = [array[j], array[i]];
        }

        this.participants = array;
        this.saveData();
    }

    /**
     * Vérifie si le mélange est possible (5 participants, aucun tirage effectué)
     */
    canShuffle(): boolean {
        return this.participants.length === this.MAX_PARTICIPANTS && this.draws.length === 0;
    }

    resetTontine(): void {
        this.participants = [];
        this.draws = [];
        this.saveData();
    }

    private saveData(): void {
        localStorage.setItem('tontine_participants', JSON.stringify(this.participants));
        localStorage.setItem('tontine_draws', JSON.stringify(this.draws));
    }

    private loadData(): void {
        const savedParticipants = localStorage.getItem('tontine_participants');
        const savedDraws = localStorage.getItem('tontine_draws');

        if (savedParticipants) {
            this.participants = JSON.parse(savedParticipants);
        }
        if (savedDraws) {
            this.draws = JSON.parse(savedDraws);
        }
    }
}
