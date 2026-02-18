import { emitter } from "../services/EventEmitter"

export const Button = () => {
    return (<button onClick={() => { emitter.dispatch('Input event', 'input event is dispatched')}}> fire event </button>)

}