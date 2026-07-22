import Helpers from "../../Helpers/CRICKET/Helpers.js";

const reducer = (state, action) => {

    const { type, payload } = action;
    
    let DeliveryType = null;

    if(payload.No_ball  != null){
        DeliveryType = "No_ball"
    }else if(payload.Wide_ball  != null){
        DeliveryType = "Wide_ball"
    }else if(payload.Ball_type  != null){
        DeliveryType = payload.Ball_type
    }else{
        DeliveryType = "legal"
    }

    switch(DeliveryType){
        case "No_ball": return {
            ...state,
            score: state.score + payload.runs,
        }

        case "Wide_ball": return {
            ...state,
            score: state.score + payload.runs,
        }

        case "legal": return Helpers.HandleLegal(state, payload);

        default: console.log(action)
    }
}

export default reducer