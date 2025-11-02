import { members } from "@wix/members";

export type Member = {
  loginEmail?: members.GetMyMemberResponse
  loginEmailVerified?: members.GetMyMemberResponse
  status?: members.GetMyMemberResponse['member'
  contact?: {
    firstName?: members.GetMyMemberResponse
    lastName?: members.GetMyMemberResponse
    phones?: members.GetMyMemberResponse[
  },
  profile?: {
    nickname?: members.GetMyMemberResponse
    photo?: {
      url?: members.GetMyMemberResponse['member'
      height?: members.GetMyMemberResponse
      width?: members.GetMyMemberResponse
      offsetX?: members.GetMyMemberResponse
      offsetY?: members.GetMyMemberResponse
    },
    title?: members.GetMyMemberResponse['member'
  },
  _createdDate?: members.GetMyMemberResponse
  _updatedDate?: members.GetMyMemberResponse
  lastLoginDate?: members.GetMyMemberResponse
}