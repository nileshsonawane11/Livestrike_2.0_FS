import {openDB} from "idb";

export const IndexDB = openDB("CricketDB", 1, {
    upgrade(db){
        if(!db.objectStoreNames.contains('event')){
            db.createObjectStore("event",{
                keyPath: "id", autoIncrement: true
            });
        }

        if(!db.objectStoreNames.contains('score')){
            db.createObjectStore("score",{
                keyPath: "id", autoIncrement: true
            });

        }

        if(!db.objectStoreNames.contains('undo_history')){
            db.createObjectStore("undo_history",{
                keyPath: "id", autoIncrement: true
            });
        }
    }
});