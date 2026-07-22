import React, { useEffect, useReducer, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import {IndexDB} from "../../Data/CRICKET/IndexDB/db.js"
import reducer from "../../Hooks/CRICKET/Reducer.js"
import initial from '../../Data/CRICKET/IndexDB/initial.js'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleLeft, faRankingStar, faGear, faPlus, faArrowCircleLeft, faArrowCircleRight, faXmark, faMale } from '@fortawesome/free-solid-svg-icons'

export default function ScorePanel() {

    const { id } = useParams();
    const ExtraType = useRef(null);
    const runs = useRef(0);
    const No_ball_type = useRef(null);
    const Wide_ball_type = useRef(null);
    const Wide_ball = useRef(null);
    const No_ball = useRef(null);
    const Wicket_type = useRef(null);
    const shot_type = useRef(null);
    const shot_angle = useRef(null);
    const Ball_type = useRef(null);

    const [showExtra, setShowExtra] = useState(false);
    const [showshots, setShowshots] = useState(false);
    const [Extrastate, setExtraState] = useState({
        type : null,
        header: '',
        buttons: []
    });

    const positions = [
        "Long On",
        "Long Off",
        "Straight",
        "Deep Extra Cover",
        "Extra Cover",
        "Cover",
        "Point",
        "Backward Point",
        "Third Man",
        "Fine Leg",
        "Deep Fine Leg",
        "Square Leg",
        "Deep Square Leg",
        "Mid Wicket",
        "Long Leg",
        "Deep Mid Wicket",
    ];

    const shotTypes = {
        "Long On": [
            "Lofted Drive",
            "On Drive",
            "Straight Loft",
            "Slog"
        ],
        "Long Off": [
            "Lofted Drive",
            "Inside-Out Drive",
            "Straight Loft",
            "Drive"
        ],
        "Straight": [
            "Straight Drive",
            "Lofted Straight Drive",
            "Punch"
        ],
        "Deep Extra Cover": [
            "Lofted Cover Drive",
            "Inside-Out",
            "Cover Drive"
        ],
        "Extra Cover": [
            "Cover Drive",
            "Inside-Out",
            "Check Drive"
        ],
        "Cover": [
            "Cover Drive",
            "Square Drive",
            "Punch"
        ],
        "Point": [
            "Cut Shot",
            "Square Cut",
            "Back-foot Punch"
        ],
        "Backward Point": [
            "Late Cut",
            "Reverse Cut",
            "Guide"
        ],
        "Third Man": [
            "Late Cut",
            "Glide",
            "Upper Cut",
            "Edge"
        ],
        "Fine Leg": [
            "Flick",
            "Leg Glance",
            "Paddle Sweep",
            "Sweep"
        ],
        "Deep Fine Leg": [
            "Hook",
            "Pull",
            "Top Edge",
            "Fine Sweep"
        ],
        "Square Leg": [
            "Flick",
            "Pull",
            "Sweep",
            "Clip"
        ],
        "Deep Square Leg": [
            "Pull",
            "Hook",
            "Slog Sweep",
            "Lofted Pull"
        ],
        "Mid Wicket": [
            "Flick",
            "Pick-up",
            "Whip",
            "Pull"
        ],
        "Long Leg": [
            "Hook",
            "Pull",
            "Leg Glance"
        ],
        "Deep Mid Wicket": [
            "Slog",
            "Slog Sweep",
            "Lofted Flick",
            "Pick-up"
        ]
    };

    const wickets = [
        { value: "BOWLED", label: "Bowled", normal: true, noBall: false, wide: false, freeHit: false },
        { value: "CAUGHT", label: "Caught", normal: true, noBall: false, wide: false, freeHit: false },
        { value: "CAUGHT_BEHIND", label: "Caught Behind", normal: true, noBall: false, wide: false, freeHit: false },
        { value: "CAUGHT_AND_BOWLED", label: "Caught and Bowled", normal: true, noBall: false, wide: false, freeHit: false },
        { value: "LBW", label: "Leg Before Wicket (LBW)", normal: true, noBall: false, wide: false, freeHit: false },
        { value: "STUMPED", label: "Stumped", normal: true, noBall: false, wide: true, freeHit: false },
        { value: "HIT_WICKET", label: "Hit Wicket", normal: true, noBall: false, wide: false, freeHit: false },

        { value: "RUN_OUT_STRIKER", label: "Run Out (Striker)", normal: true, noBall: true, wide: true, freeHit: true },
        { value: "RUN_OUT_NON_STRIKER", label: "Run Out (Non-Striker)", normal: true, noBall: true, wide: true, freeHit: true },
        { value: "RUN_OUT_MANKAD", label: "Run Out (Mankad)", normal: true, noBall: true, wide: true, freeHit: true },
        { value: "RUN_OUT_STRIKER_RETURNING", label: "Run Out (Striker Returning)", normal: true, noBall: true, wide: true, freeHit: true },
        { value: "RUN_OUT_NON_STRIKER_RETURNING", label: "Run Out (Non-Striker Returning)", normal: true, noBall: true, wide: true, freeHit: true },

        { value: "OBSTRUCTING_FIELD_STRIKER", label: "Obstructing the Field (Striker)", normal: true, noBall: true, wide: true, freeHit: true },
        { value: "OBSTRUCTING_FIELD_NON_STRIKER", label: "Obstructing the Field (Non-Striker)", normal: true, noBall: true, wide: true, freeHit: true },

        { value: "HIT_BALL_TWICE", label: "Hit the Ball Twice", normal: true, noBall: true, wide: false, freeHit: true },

        { value: "RETIRED_OUT_STRIKER", label: "Retired Out (Striker)", normal: true, noBall: true, wide: true, freeHit: true },
        { value: "RETIRED_OUT_NON_STRIKER", label: "Retired Out (Non-Striker)", normal: true, noBall: true, wide: true, freeHit: true }
    ];

    const noRunsNoShot = [
        "BOWLED",
        "CAUGHT",
        "CAUGHT_BEHIND",
        "CAUGHT_AND_BOWLED",
        "LBW",
        "HIT_WICKET",
        "STUMPED",
        "RUN_OUT_MANKAD",
        "RETIRED_OUT_STRIKER",
        "RETIRED_OUT_NON_STRIKER"
    ];

    const resetState = () => {
        // Refs
        ExtraType.current = null;
        runs.current = 0;
        No_ball_type.current = null;
        Wide_ball_type.current = null;
        Wide_ball.current = null;
        No_ball.current = null;
        Wicket_type.current = null;
        shot_type.current = null;
        shot_angle.current = null;
        Ball_type.current = null;

        // State
        setShowExtra(false);
        setShowshots(false);
        setExtraState({
            type: null,
            header: "",
            buttons: []
        });
    };

    function setNOBallType(e){
        No_ball_type.current = e.target.getAttribute('data-type');
        if(No_ball_type.current == "wicket"){
            manageExtraState("Wicket");
        }else{
            setExtraState({
                ...state,
                type: null
            });
            setShowshots(true);
        }
    }

    function setWideBallType(e){
        Wide_ball_type.current = e.target.getAttribute('data-type');
        if(Wide_ball_type.current == "wicket"){
            manageExtraState("Wicket");
        }else{
            setExtraState({
                ...state,
                type: null
            });
            setScore();
            setShowshots(false);
        }
    }

    function proceed(type){
        
        Ball_type.current = ExtraType.current;
        
        if(ExtraType.current == "Wicket") {
            Wicket_type.current = type;
            console.log("Proceeding with Wicket:", Wicket_type.current);
            setExtraState({
                ...ExtraType,
                type: null
            });

            if(noRunsNoShot.includes(type)){
                setShowshots(false);
            }else{
                if(Wide_ball.current && No_ball.current){
                    manageExtraState("Runs");
                }
            }
            
        }else if(ExtraType.current == "WB") {
            runs.current = parseInt(type.split(" ")[1])+1;
            Wide_ball.current = type;
            console.log("Proceeding with WB:", Wide_ball.current);
            return;
        }else if(ExtraType.current == "NB"){
            runs.current = parseInt(type.split(" ")[1])+1;
             No_ball.current = type;
             console.log("Proceeding with NB:", No_ball.current);
            return;
        }else if(ExtraType.current == "Bye" || ExtraType.current == "LB"){
            runs.current = parseInt(type.split(" ")[1]);
            setExtraState({
                ...ExtraType,
                type: null
            });
            setShowshots(true);
            console.log("Proceeding with Extra Runs:", type);
        }else if (ExtraType.current == "Runs"){
            setExtraState({
                ...ExtraType,
                type: null
            });
            setShowshots(true);
            console.log("Proceeding with Runs:", type);
        }
    }

    function terminate(){
        if(ExtraType.current == "Shot"){
            setExtraState({
                ...ExtraType,
                type: null
            });
            setScore();
        }
    }

    function setScore(){
        const Data = {
            Wide_ball: Wide_ball.current,
            Wicket_type: Wicket_type.current,
            No_ball: No_ball.current,
            No_ball_type: No_ball_type.current,
            Wide_ball_type: Wide_ball_type.current,
            runs: runs.current,
            shot_angle: shot_angle.current,
            shotTypes: shot_type.current,
            Ball_type: Ball_type.current
        }
        // console.log("Score Data:", Data);
        // Here you can dispatch the data to your reducer or handle it as needed

        dispatch({
            type: "update_score",
            payload: Data
        });

        resetState();
    }

    function manageExtraState(type){
        const header = {
            "WB" : "Wide Ball",
            "NB" : "No Ball",
            "Bye" : "Bye Runs",
            "LB" : "Leg Bye Runs",
            "Wicket" : "Wicket Type",
            "Runs": "Runs Scored",
            "Shot": "Shot Type"
        }

        ExtraType.current = type;

        const buttons = [];

        if(type == "Wicket"){
            let wicket_list = wickets;

            if(No_ball_type.current == "wicket"){
                wicket_list = wickets.filter(wicket => wicket.noBall);
            }else if(Wide_ball_type.current == "wicket"){
                wicket_list = wickets.filter(wicket => wicket.wide);
            }

            for (let i = 0; i < wicket_list.length; i++) {
                buttons.push(<button onClick={()=>{proceed(wicket_list[i].value)}} className='h-20 w-25 p-2 bg-white text-sm shadow-md rounded-lg text-gray-600 active:scale-90 cursor-pointer' key={i}>{wicket_list[i].label}</button>);
            }
        }else if(type == "Runs"){
            for (let i = 0; i <= 7; i++) {
                if(i == 7){
                    buttons.push(<button className='h-20 w-25 p-2 bg-white shadow-md rounded-lg text-gray-600 active:scale-90 cursor-pointer' key={i}>+</button>)
                    break;
                }
                buttons.push(
                    <button
                        key={i}
                        onClick={() => {proceed(type + " " + i);runs.current = i}}
                        className="h-20 w-25 p-2 bg-white shadow-md rounded-lg text-gray-600 active:scale-90 cursor-pointer"
                    >
                        {i}
                    </button>
                );
            }
        }else if(type == "Shot"){
            const shots = shotTypes[shot_angle.current] || [];
            for (let i = 0; i < shots.length; i++) {
                buttons.push(
                    <button
                        key={i}
                        onClick={() => {shot_type.current = shots[i];terminate();}}
                        className="h-20 w-25 p-2 bg-white text-sm shadow-md rounded-lg text-gray-600 active:scale-90 cursor-pointer"
                    >
                        {shots[i]}
                    </button>
                );
            }
        }else{
            let limit = (type == "WB" || type == "NB") ? 7 : 6;
            for (let i = (limit == 6 ? 1 : 0); i <= limit; i++) {
                if(i == limit){
                    buttons.push(<button className='h-20 w-25 p-2 bg-white shadow-md rounded-lg text-gray-600 active:scale-90 cursor-pointer' key={i}>+</button>)
                    break;
                }
                buttons.push(
                <button
                    key={i}
                    onClick={() => {
                    if (type === "WB" || type === "NB") {
                        setShowExtra(true);
                        proceed(type + " " + i);
                    } else {
                        proceed(type + " " + i);
                    }

                    setShowshots(true);
                    }}
                    className="h-20 w-25 p-2 bg-white shadow-md rounded-lg text-gray-600 active:scale-90 cursor-pointer"
                >
                    {limit > 6 ? `${type} + ` : ""}
                    {i}
                </button>
                );
            }
        }

        setExtraState({
            type : type,
            header: header[type],
            buttons: buttons
        });
    }

    function handleExtraState(e){
        const type = e.target.getAttribute('data-type');
        manageExtraState(type);
    }

    const [state, dispatch] = useReducer(reducer, initial)

  return (
    <div className="min-h-dvh w-full bg-white flex flex-col">

        <nav className="flex h-14 md:h-16 shrink-0 items-center justify-between px-4 md:px-6">
            <FontAwesomeIcon icon={faAngleLeft} className='text-xl md:text-2xl cursor-pointer'/>
            <span className='text-md md:text-xl font-semibold'>Scorecard</span>
            <div className="flex flex-row gap-4 items-center">
                <FontAwesomeIcon icon={faRankingStar} className='text-lg md:text-2xl border-2 rounded-sm p-0.5 cursor-pointer'/>
                <FontAwesomeIcon icon={faGear} className='text-xl md:text-3xl cursor-pointer'/>
            </div>
        </nav>

        <div className="flex flex-1 flex-col lg:flex-row overflow-hidden relative">

             <div className="absolute top-0 left-0 w-full h-full bg-white z-10 flex flex-col justify-center items-center p-4 pt-20 gap-4 text-white text-lg font-semibold" style={{display: showshots ? "flex" : "none"}}>
                <FontAwesomeIcon icon={faXmark} className='absolute top-4 right-4 text-2xl text-black cursor-pointer' onClick={()=>{
                    setExtraState({
                        type : null
                    });
                    setShowshots(false);
                }}/>
                {/* Outer Circle */}
                <div className="relative flex items-center justify-center overflow-hidden w-[360px] h-[360px] rounded-full border-4 border-green-800 bg-green-600">

                    {/* 8 Slices */}
                    {positions.map((position, index) => {
                    const angle = index * 22.5;

                    return (
                        <button
                        onClick={()=>{
                            shot_angle.current = position;
                            manageExtraState("Shot");
                            setShowshots(false);
                        }}
                        key={position}
                        className="absolute left-1/2 top-1/2 origin-left cursor-pointer group"
                        style={{
                            width: "60%",
                            height: "60%",
                            transformOrigin: "0 0",
                            transform: `rotate(${angle}deg)`,
                            clipPath: "polygon(0 0,40% 100%,0 150%)",
                        }}
                        >
                        {/* Slice */}
                        <div className="relative w-full h-full bg-green-700 border border-white hover:bg-green-500 transition-colors">

                            {/* Label */}
                            <span
                            className="absolute text-white text-[9px] font-medium whitespace-wrap"
                            style={{
                                left: `4%`,
                                top: "50%",
                                transform: `rotate(${-angle}deg)`,
                                width: `${position.split(" ")[0].length}ch`,
                            }}
                            >
                            {position}
                            </span>
                        </div>
                        </button>
                    );
                    })}

                    {/* Pitch */}
                    <div className="absolute z-20 flex items-center gap-8">

                    <span className="font-bold text-sm bg-green-700 px-3 text-white">
                        OFF
                    </span>

                    <div className="w-14 h-32 rounded bg-yellow-200 border-2 border-yellow-700 flex items-center justify-center relative">
                        <FontAwesomeIcon icon={faMale} className='text-2xl text-black absolute top-2'/>
                    </div>

                    <span className="font-bold text-sm bg-green-700 px-3 text-white">
                        ON
                    </span>

                    </div>
                </div>
            </div>

            <div className="absolute top-0 left-0 w-full h-full bg-white z-10 flex flex-col items-center p-4 pt-20 gap-4 text-white text-lg font-semibold" style={{display: Extrastate.type ? "flex " : "none", justifyContent: Extrastate.type == "Wicket" ? "start" : "center", overflowY: Extrastate.type == "Wicket" ? "scroll" : "hidden"}}>
                <FontAwesomeIcon icon={faXmark} className='absolute top-4 right-4 text-2xl text-black cursor-pointer' onClick={()=>{
                    setExtraState({
                        type : null
                    });
                    setShowExtra(false);
                }}/>
                <div className="flex flex-col justify-center items-center">
                    <div className="text-2xl text-red-600">{Extrastate.header}</div>
                    {(Extrastate.type == "WB" || Extrastate.type == "NB") && <div className="text-black">({Extrastate.type}=1)</div>}
                </div>
                <div className="grid grid-cols-2 gap-5">
                    {Extrastate.buttons}
                </div>
                {showExtra && Extrastate.type == 'NB' && (<div className="flex gap-2">
                    <button data-type="hit" className='p-3 bg-red-600 text-sm shadow-md rounded-lg text-white active:scale-90 cursor-pointer' onClick={(e)=>{
                        setNOBallType(e)
                    }}>Hit</button>
                    <button data-type="bye" className='p-3 bg-red-600 text-sm shadow-md rounded-lg text-white active:scale-90 cursor-pointer' onClick={(e)=>{
                        setNOBallType(e)
                    }}>Bye</button>
                    <button data-type="legBye" className='p-3 bg-red-600 text-sm shadow-md rounded-lg text-white active:scale-90 cursor-pointer' onClick={(e)=>{
                        setNOBallType(e)
                    }}>Leg Bye</button>
                    <button data-type="wicket" className='p-3 bg-red-600 text-sm shadow-md rounded-lg text-white active:scale-90 cursor-pointer' onClick={(e)=>{
                        setNOBallType(e)
                    }}>Wicket</button>
                </div>)}
                {showExtra && Extrastate.type == 'WB' && (<div className="flex gap-2">
                    <button data-type="wicket" className='p-3 bg-red-600 text-sm shadow-md rounded-lg text-white active:scale-90 cursor-pointer' onClick={(e)=>{
                        setWideBallType(e)
                    }}>Wicket</button>
                    <button data-type="none" className='p-3 bg-red-600 text-sm shadow-md rounded-lg text-white active:scale-90 cursor-pointer' onClick={(e)=>{
                        setWideBallType(e);
                    }}>None</button>
                </div>)}
            </div>

            <div className="flex flex-col w-full lg:w-1/2 lg:gap-20 gap-4 p-4 overflow-y-auto">
                <div className="w-full text-center lg:text-2xl">{state.status}</div>
                <div className="flex flex-row items-center justify-between w-full">
                    <div className="flex flex-col items-start justify-center gap-1 p-3 w-full">
                        <div className="text-6xl font-semibold text-red-600 lg:text-7xl">
                            {state.score}/{state.wickets}
                        </div>
                        <div className="text-lg lg:text-xl">
                            {state.overs_completed}/12 Overs
                        </div>
                    </div>
                    <div className="flex flex-col items-end justify-center gap-1 w-4/3">
                        <div className="lg:text-5xl text-xl font-semibold text-right">
                            New Delhi Heroes
                        </div>
                        <div className="lg:text-xl flex flex-col items-end justify-center text-sm w-full">
                            <span>CRR: {state.CRR}</span>
                            {state.inning === 2 && <span>RRR: {state.RRR}</span>}
                        </div>
                    </div>
                </div>
                <div className="w-full rounded-md overflow-hidden">
                    <table className="score-table lg:text-xl">
                        <thead>
                            <tr>
                                <th className="text-left">Batsman</th>
                                <th>R</th>
                                <th>B</th>
                                <th>4s</th>
                                <th>6s</th>
                                <th>SR</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td className="text-left">{state.batsmans.striker.name}</td>
                                <td>{state.batsmans.striker.runs}</td>
                                <td>{state.batsmans.striker.balls_faced}</td>
                                <td>{state.batsmans.striker.four}</td>
                                <td>{state.batsmans.striker.six}</td>
                                <td>{state.batsmans.striker.strike_rate}</td>
                            </tr>

                            <tr>
                                <td className="text-left">{state.batsmans.non_striker.name}</td>
                                <td>{state.batsmans.non_striker.runs}</td>
                                <td>{state.batsmans.non_striker.balls_faced}</td>
                                <td>{state.batsmans.non_striker.four}</td>
                                <td>{state.batsmans.non_striker.six}</td>
                                <td>{state.batsmans.non_striker.strike_rate}</td>
                            </tr>
                        </tbody>

                        <thead>
                            <tr>
                                <th className="text-left">Bowler</th>
                                <th>O</th>
                                <th>M</th>
                                <th>R</th>
                                <th>W</th>
                                <th>Eco</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td className="text-left">{state.bowler.name}</td>
                                <td>{state.bowler.overs}</td>
                                <td>{state.bowler.maiden}</td>
                                <td>{state.bowler.runs}</td>
                                <td>{state.bowler.wickets}</td>
                                <td>{state.bowler.eco}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex flex-col w-full lg:w-1/2 min-h-[320px] lg:min-h-0 ">
                <div
                className="
                    ball_container
                    h-15
                    lg:h-20
                    w-full
                    flex
                    items-center
                    gap-3
                    lg:gap-10
                    px-3
                    overflow-x-auto
                    overflow-y-hidden
                    whitespace-nowrap
                "
                >
                {Object.values(state.current_over).map((ball, index) => (
                    <span
                    key={index}
                    className="
                        shrink-0
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-full
                        bg-white
                        shadow-md
                        font-semibold
                        lg:scale-160
                    "
                    >
                    {(ball.type === 'Wicket') ? 'W' : (ball.type === 'legal') ? ball.runs : ball.runs+ball.type}
                    </span>
                ))}
                </div>
                <div className="flex-1 grid grid-cols-11 grid-rows-8 gap-1 p-2">
                    <button onClick={()=>{
                        runs.current = 0;
                        setScore();
                    }} className='score-btn col-span-3 row-span-3 cursor-pointer bg-gray-50'>0</button>
                    <button onClick={()=>{
                        runs.current = 1;
                        setShowshots(true);
                    }} className='score-btn col-span-3 row-span-3 cursor-pointer bg-gray-50'>1</button>
                    <button onClick={()=>{
                       runs.current = 2;
                       setShowshots(true);
                    }} className='score-btn col-span-3 row-span-3 cursor-pointer bg-gray-50'>2</button>
                    <button onClick={()=>{
                        dispatch({
                            "type":"undo",
                        })
                    }} className='score-btn row-span-2 col-span-2 cursor-pointer bg-gray-50'>
                        <svg width="20" height="20" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.1549 0.350956C10.9466 0.126228 10.6642 0 10.3697 0C10.0753 0 9.79286 0.126228 9.58452 0.350956L0.324959 10.3513C0.116877 10.5763 0 10.8813 0 11.1993C0 11.5174 0.116877 11.8224 0.324959 12.0474L9.58452 22.0477C9.79516 22.2597 10.0738 22.3751 10.3616 22.3696C10.6495 22.3641 10.9241 22.2382 11.1277 22.0183C11.3313 21.7984 11.4479 21.5018 11.453 21.1909C11.4581 20.88 11.3512 20.5791 11.1549 20.3517L3.79174 12.3994H20.7404C21.9212 12.3994 23.7154 12.7914 25.185 13.9338C26.5954 15.0315 27.7777 16.8699 27.7777 19.9996C27.7777 23.1294 26.5954 24.9678 25.185 26.0655C23.7154 27.2079 21.9212 27.5999 20.7404 27.5999H16.2958C16.0012 27.5999 15.7185 27.7263 15.5102 27.9514C15.3018 28.1765 15.1847 28.4817 15.1847 28.8C15.1847 29.1182 15.3018 29.4235 15.5102 29.6485C15.7185 29.8736 16.0012 30 16.2958 30H20.7404C22.2768 30 24.5554 29.512 26.4828 28.0143C28.4666 26.4719 30 23.9102 30 19.9996C30 16.0891 28.4666 13.5274 26.4828 11.985C24.5554 10.4873 22.2753 9.9993 20.7404 9.9993H3.79174L11.1549 2.04702C11.363 1.82201 11.4799 1.517 11.4799 1.19899C11.4799 0.880974 11.363 0.575965 11.1549 0.350956Z" fill="black"/>
                        </svg>
                    </button>
                    <button onClick={()=>{
                        dispatch({
                            "type":"redo",
                        })
                    }} className='score-btn row-span-2 col-span-2 cursor-pointer bg-gray-50'>
                        <svg width="20" height="20" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 7.14286H25.2312L20.7475 2.02L22.5 0L30 8.57143L22.5 17.1429L20.7475 15.1214L25.2275 10H10C8.01088 10 6.10322 10.9031 4.6967 12.5105C3.29018 14.118 2.5 16.2981 2.5 18.5714C2.5 20.8447 3.29018 23.0249 4.6967 24.6323C6.10322 26.2398 8.01088 27.1429 10 27.1429H20V30H10C7.34784 30 4.8043 28.7959 2.92893 26.6527C1.05357 24.5094 0 21.6025 0 18.5714C0 15.5404 1.05357 12.6335 2.92893 10.4902C4.8043 8.34694 7.34784 7.14286 10 7.14286Z" fill="black"/>
                        </svg>
                    </button>


                    <button onClick={()=>{
                        runs.current = 3;
                        setShowshots(true);
                    }} className='score-btn col-span-3 row-span-3 cursor-pointer bg-gray-50'>3</button>
                    <button onClick={()=>{
                        runs.current = 4;
                        setShowshots(true);
                    }} className='score-btn col-span-3 row-span-3 cursor-pointer bg-blue-50'>4</button>
                    <button onClick={()=>{
                        runs.current = 6;
                        setShowshots(true);
                    }} className='score-btn col-span-3 row-span-3 cursor-pointer bg-green-50'>6</button>
                    <button className='score-btn row-span-2 col-span-2 cursor-pointer bg-gray-50'>
                        <FontAwesomeIcon icon={faPlus} />
                    </button>

                    <button onClick={(e)=>{
                        handleExtraState(e)
                    }} data-type="WB" className='score-btn h-15 col-span-2 row-span-2 cursor-pointer bg-gray-50'>WB</button>
                    <button onClick={(e)=>{
                        handleExtraState(e)
                    }} data-type="NB" className='score-btn h-15 col-span-2 row-span-2 cursor-pointer bg-gray-50'>NB</button>
                    <button onClick={(e)=>{
                        handleExtraState(e)
                    }} data-type="Bye" className='score-btn h-15 col-span-2 row-span-2 cursor-pointer bg-gray-50'>Bye</button>
                    <button onClick={(e)=>{
                        handleExtraState(e)
                    }} data-type="LB" className='score-btn h-15 col-span-2 row-span-2 cursor-pointer bg-gray-50'>LB</button>
                    <button onClick={(e)=>{
                        handleExtraState(e)
                    }} data-type="Wicket" className='score-btn h-15 col-span-3 row-span-2 cursor-pointer bg-red-50 text-red-500'>OUT</button>
                </div>
            </div>
        </div>
    </div>
  )
}
