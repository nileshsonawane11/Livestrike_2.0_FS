class Score{
    HandleLegal(state, payload){
        let newState = this.UpdateScore(state, payload.runs);

        newState = this.CalculateOver(newState);

        newState = this.updateBowler(newState, payload);

        newState = this.updateBatsman(newState, payload);

        if((payload.runs % 2) == 1){
            newState = this.SwapBatsmans(newState)
        }

        return newState;
    }

    UpdateScore(state, runs){
        return{
            ...state,
            score: state.score + runs
        }
    }

    updateBatsman(state, payload){

        let isFour = false;
        let isSix = false;

        if(payload.runs == 4){
            isFour = true
        }else if (payload.runs == 6){
            isSix = true;
        }

        return{
            ...state,
            batsmans:{
                ...state.batsmans,
                striker:{
                    ...state.batsmans.striker,
                    runs: state.batsmans.striker.runs + payload.runs,
                    balls_faced: parseInt(state.batsmans.striker.balls_faced) + 1,
                    four: isFour ? (state.batsmans.striker.four + 1) : state.batsmans.striker.four,
                    six: isSix ? (state.batsmans.striker.six + 1) : state.batsmans.striker.six,
                    strike_rate: this.GetStrikeRate(state.batsmans.striker.runs + payload.runs, parseInt(state.batsmans.striker.balls_faced) + 1),
                }
            }
        }
    }

    updateBowler(state, payload){
        const [over, balls] = state.bowler.overs.split('.').map(Number);
        const updatedOver = this.verifyOver(over, balls);

        return{
            ...state,
            bowler:{
                ...state.bowler,
                overs: updatedOver,
                medain: this.verifyMaidenOver(state.current_over) ? state.bowler.medain +1 : state.bowler.medain,
                runs: state.bowler.runs + payload.runs
            }
        }
    }

    verifyOver(over, balls){
        const updatedBalls = balls +1;

        if(updatedBalls == 6){
                return `${over + 1}.0`
        }else{
                return `${over}.${updatedBalls}`
        }
    }

    CalculateOver(state){
        const [over, balls] = state.overs_completed.split(".").map(Number);        
        const updatedOver = this.verifyOver(over, balls);

        return{
            ...state,
            overs_completed: updatedOver,
        }
    }

    SwapBatsmans(state) {
        return {
            ...state,
            batsmans: {
                ...state.batsmans,
                striker: state.batsmans.non_striker,
                non_striker: state.batsmans.striker,
            }
        };
    }

    GetStrikeRate(runs, balls){
        return ((runs / balls) * 100).toFixed(2);
    }

    GetEco(runs, overs){
        if(overs === 0) return "0.00";
        return (runs / overs).toFixed(2);
    }

    GetCRR(score, overs){
        if(overs === 0) return "0.00";
        return (score / overs).toFixed(2);
    }

    GetRRR(target, currentScore, Completed_overs, totalOvers) {
        const runsRequired = target - currentScore;

        if (runsRequired <= 0) return "0.00";

        const totalBalls = totalOvers * 6;
        const legalBalls = (parseInt(Completed_overs.split('.')[0]) * 6) + (parseInt(Completed_overs.split('.')[1]))
        const ballsRemaining = totalBalls - legalBalls;

        if (ballsRemaining <= 0) return "0.00";

        const oversRemaining = ballsRemaining / 6;

        return (runsRequired / oversRemaining).toFixed(2);
    }

    verifyMaidenOver(balls){
        return balls.length >= 6 &&
            balls.every(ball => ball.runs === 0);
    }
}

export default new Score();