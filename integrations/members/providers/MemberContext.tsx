import { createContext, useContext } from
import { Member } from '..';

// Types for member state
export interface MemberState {
  member: Member | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Member actions interface
export interface MemberActions {
  loadCurrentMember: () => Promise<void>;
  login: () => void;
  logout: () => void;
  clearMember: () => void;
}

// Combined context type
export interface MemberContextType extends
  actions: MemberActions;
}

// Create the context
export const MemberContext = createContext<

// Custom hook to use the member context



