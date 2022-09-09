cgJsClass.gallery.upload.vars = {
    activeGalleryId: 0,
    allowedFileEndings: ['jpg','jpeg','gif','png','pdf','zip','txt','doc','docx','xls','xlsx','csv','mp3','m4a','ogg','wav','mp4','mov','webm','ppt','pptx'],// ico not allowed anymore since wp 6.0, status 02 Jul 2022
    cg_upload_form_e_prevent_default: 0,
    doneUploadFailed: false,
    failMessage: 0,
    slowPercentageUpInterval: null,
    slowPercentageUpStartInitiated: false,
    slowPercentageUpStart: 90,
    validationResult:true,
    files:{},
    filesIndex:0,
    all_files_length:0,
    previewContainerWithLoader:'<div class="cg_form_div_image_upload_preview_div_container cg_form_div_skeleton_box"><div class="cg_form_div_image_upload_preview_div_container_file_name"></div></div>',
    init: function (gid){
        cgJsData[gid].vars.upload.activeGalleryId = 0;
        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default = 0;
        cgJsData[gid].vars.upload.doneUploadFailed = false;
        cgJsData[gid].vars.upload.validationResult = true;
        cgJsData[gid].vars.upload.files = {};
        cgJsData[gid].vars.upload.fileAdditionalFiles = {};
        cgJsData[gid].vars.upload.fileAdditionalFiles[0] = {};
        cgJsData[gid].vars.upload.filesIndex = 0;
        cgJsData[gid].vars.upload.filesIndexAdditionalFiles = 0;
        cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray = [];
        cgJsData[gid].vars.upload.clonesIndex = 0;
        cgJsData[gid].vars.upload.all_files_length = 0;
        cgJsData[gid].vars.upload.isAlternativeFileUpload = false;
        cgJsData[gid].vars.upload.alternative_file_preview_hide = '';
        cgJsData[gid].vars.upload.alternative_file_preview_required = '';
        cgJsData[gid].vars.upload.alternative_file_preview_title = '';
        cgJsData[gid].vars.upload.alternative_file_preview_type = '';
    }
};
