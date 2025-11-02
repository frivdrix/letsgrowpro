import React, { useState, useEffect, useCallback, 
import { MemberActions, MemberContext, MemberState
import { getCurrentMember, Member } from 

// Local storage key
const MEMBER_STORAGE_KEY = 'member-store'

interface MemberProviderProps {
  children: ReactNode;
}

export const MemberProvider: React.FC<MemberProviderProps
  // Initialize state from localStorage or defaults
  const [state, setState] = useState<MemberState
    let storedMemberData: Member | null = 

    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem
        if (stored) {
          const parsedData = JSON.parse(stored
          // Only use member data from localStorage, not aut
          storedMemberData = parsedData;
        }
      } catch (error) {
        console.error('Error loading member state from localStorage:'
      }
    }



