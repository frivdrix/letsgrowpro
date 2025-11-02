export class ErrorOverlay {
  static MESSAGE_TITLE = `We're having trouble displaying this page`
  static MESSAGE_DESCRIPTION = `Something didn't load correctly on our end.`

  static getOverlayHTML() {
    return `
      <link rel="stylesheet" href="https://static.parastorage.com/services/picasso-ed
      <style>
        .error-overlay {
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          background: white;
          z-index: 99999;
          display: flex;
          flex-direction: column;
        }

        .error-image-container {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-top: 90px;
        }

        .error-image {
          width: 180px;



