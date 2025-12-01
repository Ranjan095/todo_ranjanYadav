

import { combineReducers, legacy_createStore } from 'redux';
import { todoReducer } from './reducer';


export const store=legacy_createStore(combineReducers({
    todo:todoReducer
}))
