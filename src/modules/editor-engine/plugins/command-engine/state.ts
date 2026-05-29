import { PlusCommand } from "./registry";

export interface DropdownState {
  isOpen: boolean;
  activeIndex: number;
  items: PlusCommand[];
  category?: string;
}

export type DropdownAction =
  | { type: "OPEN_TRIGGER"; payload: { items: PlusCommand[] } }
  | { type: "CLOSE" }
  | { type: "SET_ITEMS"; payload: { items: PlusCommand[] } }
  | { type: "SET_ACTIVE_INDEX"; payload: { index: number } }
  | { type: "MOVE_NEXT" }
  | { type: "MOVE_PREV" };

export const initialDropdownState: DropdownState = {
  isOpen: false,
  activeIndex: 0,
  items: [],
  category: undefined
};

export function dropdownReducer(state: DropdownState, action: DropdownAction): DropdownState {
  switch (action.type) {
    case "OPEN_TRIGGER":
      return {
        ...state,
        isOpen: true,
        activeIndex: 0,
        items: action.payload.items
      };
    case "CLOSE":
      return {
        ...state,
        isOpen: false,
        activeIndex: 0,
        items: []
      };
    case "SET_ITEMS":
      return {
        ...state,
        items: action.payload.items,
        activeIndex: 0
      };
    case "SET_ACTIVE_INDEX":
      return {
        ...state,
        activeIndex: Math.max(0, Math.min(action.payload.index, state.items.length - 1))
      };
    case "MOVE_NEXT": {
      const len = state.items.length;
      if (len === 0) return state;
      return {
        ...state,
        activeIndex: (state.activeIndex + 1) % len
      };
    }
    case "MOVE_PREV": {
      const len = state.items.length;
      if (len === 0) return state;
      return {
        ...state,
        activeIndex: (state.activeIndex - 1 + len) % len
      };
    }
    default:
      return state;
  }
}
