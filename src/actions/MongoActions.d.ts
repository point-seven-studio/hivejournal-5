export default MongoActions;
declare namespace MongoActions {
  function reset(): {
    type: string;
  };
  function setFailedQueue(
    data: any,
  ): {
    response: any;
    type: string;
  };
  function createUserError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function createUserSuccess(
    response: any,
  ): {
    response: any;
    type: string;
  };
  function createUser(data: any, cb: any): (dispatch: any) => void;
  function createNoteError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function createNoteSuccess(
    response: any,
  ): {
    response: any;
    type: string;
  };
  function createNote(data: any, cb: any): (dispatch: any) => void;
  function getNotesError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function getNotesSuccess(
    response: any,
    page: any,
    main_tag: any,
  ): {
    response: any;
    page: any;
    type: string;
  };
  function getNotes(
    page_num: any,
    cb: any,
    page_size?: number,
    exclude?: any,
  ): (dispatch: any) => void;
  function archiveNoteError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function archiveNoteSuccess(
    response: any,
  ): {
    response: any;
    type: string;
  };
  function archiveNote(note: any, cb: any): (dispatch: any) => void;
  function unArchiveNoteError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function unArchiveNoteSuccess(
    response: any,
  ): {
    response: any;
    type: string;
  };
  function unArchiveNote(note_id: any, cb: any): (dispatch: any) => void;
  function updateNotePermissionsError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function updateNotePermissionsSuccess(
    id: any,
    permissions: any,
  ): {
    id: any;
    permissions: any;
    type: string;
  };
  function updateNotePermissions(
    note: any,
    permissions: any,
    cb: any,
  ): (dispatch: any) => void;
  function getExceptNotesError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function getExceptNotesSuccess(
    response: any,
    page: any,
  ): {
    response: any;
    page: any;
    type: string;
  };
  function getExceptNotes(page_num: any, cb: any): (dispatch: any) => void;
  function getNotesOtherSingleError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function getNotesOtherSingleSuccess(
    response: any,
    page: any,
  ): {
    response: any;
    page: any;
    type: string;
  };
  function getNotesOtherSingle(
    note_userid: any,
    page_num: any,
    cb: any,
  ): (dispatch: any) => void;
  function updateNoteImageError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function updateNoteImageSuccess(
    note_id: any,
    image_url: any,
  ): {
    note_id: any;
    image_url: any;
    type: string;
  };
  function updateNoteImage(
    note_id: any,
    image_url: any,
    cb: any,
  ): (dispatch: any) => void;
  function getFilteredNotes(
    main_tags: any,
    page_num: any,
    cb: any,
    page_size?: number,
  ): (dispatch: any) => void;
  function getToDoNotes(
    page_num: any,
    cb: any,
    page_size?: number,
  ): (dispatch: any) => void;
  function getUnencryptedNotesError(
    error: any,
  ): {
    error: any;
    type: any;
  };
  function getUnencryptedNotesSuccess(
    response: any,
  ): {
    response: any;
    type: string;
  };
  function getUnencryptedNotes(cb: any): (dispatch: any) => void;
  function updateNoteVideoError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function updateNoteVideoSuccess(
    id: any,
    videoURL: any,
  ): {
    id: any;
    videoURL: any;
    type: string;
  };
  function updateNoteVideoURL(
    note_id: any,
    videoURL: any,
    cb: any,
  ): (dispatch: any) => void;
  function updateNoteParamError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function updateNoteParamSuccess(
    id: any,
    videoURL: any,
  ): {
    id: any;
    videoURL: any;
    type: string;
  };
  function updateNoteParam(
    note_id: any,
    data: any,
    cb: any,
  ): (dispatch: any) => void;
  function updateTodoSortError(
    error: any,
  ): {
    error: any;
    type: string;
  };
  function updateTodoSortSuccess(
    response: any,
  ): {
    response: any;
    type: string;
  };
  function updateTodoSort(data: any, cb: any): (dispatch: any) => void;
}
