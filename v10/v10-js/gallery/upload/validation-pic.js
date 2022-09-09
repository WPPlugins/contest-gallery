cgJsClass.gallery.upload.validation.checkPicCgGalleryUpload = function($,e,gid,$imageUploadField, isOnChange,$cg_form_div_image_step,
                                                                       isOnSubmit,stepNumber,stepsLength,$mainCGdivUploadForm,file,additionalFilesOrder) {

    cgJsData[gid].vars.upload.file_upload_failed = 0;

    var cg_form_div_file_error_target = '.cg_input_image_upload_id_in_gallery';

    if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
        cg_form_div_file_error_target = '.cg_form_div_additional_file_container_real[data-cg-additional-files-order="'+additionalFilesOrder+'"] .cg_form_div_image_upload_preview';
        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div_additional_file_container_real').find('.cg_input_error:not(.cg_form_div_error_file_resolution)').addClass('cg_hide');
    }else{
        $cg_form_div_image_step.find('.cg_input_image_upload_id_in_gallery').closest('.cg_form_div:not(.cg_form_div_error_file_resolution)').removeClass('cg_form_div_error').find('.cg_input_error:not(.cg_form_div_error_file_resolution)').addClass('cg_hide');
    }

    var filename = undefined;

    if(file){
        filename = file.name;
    }

    var BulkUploadQuantity = cgJsData[gid].options.general.BulkUploadQuantity;
    var BulkUploadMinQuantity = cgJsData[gid].options.general.BulkUploadMinQuantity;

    // Wenn Null dann sozusagen unlimited
    if(BulkUploadQuantity==0){BulkUploadQuantity=1000;}
    if(BulkUploadMinQuantity==0){BulkUploadMinQuantity=1;}

    var ActivateBulkUpload = cgJsData[gid].options.general.ActivateBulkUpload;

    if(!file || !filename || filename==""){

        // show if only is one image to upload there
        if(ActivateBulkUpload==1){

            if(!$cg_form_div_image_step.find('.cg_form_div_image_upload.cg_form_div_image_upload_added').length){
                var cg_no_picture_is_choosed = cgJsClass.gallery.language[gid].ChooseYourImage;
                $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_no_picture_is_choosed+'');
                cgJsData[gid].vars.upload.file_upload_failed = 1;
                $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error');
                cgJsClass.gallery.upload.functions.preventDefault(e,gid,undefined,isOnSubmit,additionalFilesOrder);
            }

            if(isOnSubmit && cgJsData[gid].vars.upload.all_files_length<BulkUploadMinQuantity) {
                var cg_language_BulkUploadLowQuantityIs = cgJsClass.gallery.language[gid].BulkUploadLowQuantityIs;
                $mainCGdivUploadForm.find('.cg_form_upload_submit_div .cg_input_error').removeClass('cg_hide').text('' + cg_language_BulkUploadLowQuantityIs + ': ' + BulkUploadMinQuantity + '');
                //$mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div .cg_input_error').removeClass('cg_hide').text('' + cg_language_BulkUploadLowQuantityIs + ': ' + BulkUploadMinQuantity + '');
                cgJsData[gid].vars.upload.file_upload_failed = 1;
                $mainCGdivUploadForm.find('.cg_form_div.cg_form_upload_submit_div').addClass('cg_form_div_error');
                //$mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div').addClass('cg_form_div_error');
                cgJsClass.gallery.upload.functions.preventDefault(e,gid,undefined,isOnSubmit,additionalFilesOrder);

            }else if(cgJsData[gid].vars.upload.all_files_length>BulkUploadQuantity){

                var cg_language_BulkUploadQuantityIs = cgJsClass.gallery.language[gid].BulkUploadQuantityIs;
                //$mainCGdivUploadForm.find('.cg_form_upload_submit_div .cg_input_error').removeClass('cg_hide').text(''+cg_language_BulkUploadQuantityIs+': '+BulkUploadQuantity+'');
                $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div .cg_input_error').removeClass('cg_hide').text('' + cg_language_BulkUploadQuantityIs + ': ' + BulkUploadQuantity + '');
                cgJsData[gid].vars.upload.file_upload_failed = 1;
                //$mainCGdivUploadForm.find('.cg_form_div.cg_form_upload_submit_div').addClass('cg_form_div_error');
                $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div').addClass('cg_form_div_error');
                cgJsClass.gallery.upload.functions.preventDefault(e,gid,undefined,isOnSubmit,additionalFilesOrder);

            }else{

                if(!(cgJsData[gid].vars.upload.all_files_length<BulkUploadMinQuantity) && !(cgJsData[gid].vars.upload.all_files_length>BulkUploadQuantity)){
                    $mainCGdivUploadForm.find('.cg_form_upload_submit_div .cg_input_error').addClass('cg_hide')
                }

                if(isOnSubmit===true && stepNumber == stepsLength){
                    cgJsClass.gallery.upload.functions.submitForm(e,$,gid,isOnSubmit,stepNumber,stepsLength,$mainCGdivUploadForm);
                }
            }
        }else{// simple prevent only without message

            if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
                cgJsClass.gallery.upload.functions.checkImageUploadAdded($cg_form_div_image_step,true);
            }

            if(!$cg_form_div_image_step.find('.cg_form_div_image_upload.cg_form_div_image_upload_added').length){
                if(!$mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
                    var cg_no_picture_is_choosed = cgJsClass.gallery.language[gid].ChooseYourImage;
                    $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_no_picture_is_choosed+'');
                    $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error');
                }
                cgJsData[gid].vars.upload.file_upload_failed = 1;
                cgJsClass.gallery.upload.functions.preventDefault(e,gid,undefined,isOnSubmit,additionalFilesOrder);
            }else{
                if(isOnSubmit===true && stepNumber == stepsLength){
                    cgJsClass.gallery.upload.functions.submitForm(e,$,gid,isOnSubmit,stepNumber,stepsLength,$mainCGdivUploadForm);
                }
            }
        }

    }else{

        $cg_form_div_image_step.find('.cg_input_error_image_upload').empty();

        var fileType = file.type;
        var fileTypeEndingString= filename.split('.')[filename.split('.').length-1].toLowerCase();
        //var allowedFileEndings = ['jpg','jpeg','gif','png','ico','pdf','zip','txt','doc','docx','xls','xlsx','csv','mp3','m4a','ogg','wav','mp4','mov','webm','ppt','pptx'];
        var allowedFileEndings = cgJsClass.gallery.upload.vars.allowedFileEndings;// ico not allowed anymore since wp 6.0, status 02 Jul 2022

        var restrictJpg = cgJsData[gid].options.general.MaxResJPGon;
        var restrictPng = cgJsData[gid].options.general.MaxResPNGon;
        var restrictGif = cgJsData[gid].options.general.MaxResGIFon;
        var restrictIco = cgJsData[gid].options.general.MaxResICOon;

        if (restrictJpg==1) {var MaxResJPGwidth = cgJsData[gid].options.general.MaxResJPGwidth;var MaxResJPGheight = cgJsData[gid].options.general.MaxResJPGheight;}
        if (restrictPng==1) {var MaxResPNGwidth = cgJsData[gid].options.general.MaxResPNGwidth;var MaxResPNGheight = cgJsData[gid].options.general.MaxResPNGheight;}
        if (restrictGif==1) {var MaxResGIFwidth = cgJsData[gid].options.general.MaxResGIFwidth;var MaxResGIFheight = cgJsData[gid].options.general.MaxResGIFheight;}
        if (restrictIco==1) {var MaxResICOwidth = cgJsData[gid].options.general.MaxResICOwidth;var MaxResICOheight = cgJsData[gid].options.general.MaxResICOheight;}

        var isFileTypeNotAllowed = false;
        var isImage = false;

        if(fileType == 'image/jpeg' || fileType == 'image/png' || fileType == 'image/gif' || fileType == 'image/x-icon'){
            isImage = true;
        }

        var isNotAllowedByWordPressConf = true;

        for(var key in cgJsClass.gallery.vars.allowed_mime_types){
            if(!cgJsClass.gallery.vars.allowed_mime_types.hasOwnProperty(key)){
                break;
            }
            if(key.indexOf(fileTypeEndingString)>-1){// key is short like zip, the value is long but php based, might be different from javascript file type
                isNotAllowedByWordPressConf = false;
                break;
            }
        }

        // general check
        if ((
                fileType != 'image/jpeg' && fileType != 'image/png' && fileType != 'image/gif' &&
                fileType != 'image/x-icon'  && fileType != 'application/pdf' && fileType != 'application/x-zip-compressed' &&
                fileType != 'text/plain'  && fileType != 'application/msword' && fileType != 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' &&
                fileType != 'application/vnd.ms-excel'  && fileType != 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' && fileType != 'text/csv' &&
                fileType != 'audio/mpeg' && fileType != 'audio/x-m4a' && fileType != 'audio/ogg' && fileType != 'audio/wav' &&
            fileType != 'video/mp4' && fileType != 'video/avi' && fileType != 'video/webm' && fileType != 'video/quicktime' && fileType != 'video/x-ms-wmv' &&
            fileType != 'application/vnd.openxmlformats-officedocument.presentationml.presentation' && fileType != 'application/vnd.ms-powerpoint'
            )
            || allowedFileEndings.indexOf(fileTypeEndingString)==-1
            || isNotAllowedByWordPressConf == true
        )
        {

            var cg_file_not_allowed = cgJsClass.gallery.language[gid].ThisFileTypeIsNotAllowed;
            $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_file_not_allowed+'');
            cgJsData[gid].vars.upload.file_upload_failed = 1;
            $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error');
            cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
            isFileTypeNotAllowed = true;
        }else{
            if(
                ((fileType == 'image/jpeg' && cgJsData[gid].options.pro.AllowUploadJPG != 1) || (fileType == 'image/jpeg' && !cgJsData[gid].options.pro.AllowUploadIMG)) ||
                ((fileType == 'image/png' && cgJsData[gid].options.pro.AllowUploadPNG != 1) || (fileType == 'image/png' && !cgJsData[gid].options.pro.AllowUploadIMG)) ||
                ((fileType == 'image/gif' && cgJsData[gid].options.pro.AllowUploadGIF != 1) || (fileType == 'image/gif' && !cgJsData[gid].options.pro.AllowUploadIMG)) ||
                ((fileType == 'image/x-icon' && cgJsData[gid].options.pro.AllowUploadICO != 1) || (fileType == 'image/x-icon' && !cgJsData[gid].options.pro.AllowUploadIMG)) ||
                (fileType == 'application/pdf' && cgJsData[gid].options.pro.AllowUploadPDF != 1) ||
                (fileType == 'application/x-zip-compressed' && cgJsData[gid].options.pro.AllowUploadZIP != 1) ||
                (fileType == 'text/plain' && cgJsData[gid].options.pro.AllowUploadTXT != 1) ||
                (fileType == 'application/msword' && cgJsData[gid].options.pro.AllowUploadDOC != 1) ||
                (fileType == 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' && cgJsData[gid].options.pro.AllowUploadDOCX != 1) ||
                (fileType == 'application/vnd.ms-excel' && cgJsData[gid].options.pro.AllowUploadXLS != 1) ||
                (fileType == 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' && cgJsData[gid].options.pro.AllowUploadXLSX != 1) ||
                (fileType == 'text/csv' && cgJsData[gid].options.pro.AllowUploadCSV != 1) ||
                (fileType == 'audio/mpeg' && cgJsData[gid].options.pro.AllowUploadMP3 != 1) ||
                (fileType == 'audio/x-m4a' && cgJsData[gid].options.pro.AllowUploadM4A != 1) ||
                (fileType == 'audio/ogg' && cgJsData[gid].options.pro.AllowUploadOGG != 1) ||
                (fileType == 'audio/wav' && cgJsData[gid].options.pro.AllowUploadWAV != 1) ||
                (fileType == 'video/mp4' && cgJsData[gid].options.pro.AllowUploadMP4 != 1) ||
                //(fileType == 'video/avi' && cgJsData[gid].options.pro.AllowUploadAVI != 1) ||
                (fileType == 'video/quicktime' && cgJsData[gid].options.pro.AllowUploadMOV != 1) ||
                //(fileType == 'video/x-ms-wmv' && cgJsData[gid].options.pro.AllowUploadWMV != 1) ||
                (fileType == 'video/webm' && cgJsData[gid].options.pro.AllowUploadWEBM != 1) ||
                (fileType == 'application/vnd.ms-powerpoint' && cgJsData[gid].options.pro.AllowUploadPPT != 1) ||
                (fileType == 'application/vnd.openxmlformats-officedocument.presentationml.presentation' && cgJsData[gid].options.pro.AllowUploadPPTX != 1)
            ){
                var cg_file_not_allowed = cgJsClass.gallery.language[gid].ThisFileTypeIsNotAllowed;
                $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_file_not_allowed+'');
                cgJsData[gid].vars.upload.file_upload_failed = 1;
                $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error');
                cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                isFileTypeNotAllowed = true;
            }
        }

        //- Prüfen ob das berechtigte Bildformat übergeben wurde   --- ENDE

        //- Prüfen ob der Größe der Bilder in MB

        // Überprüfen ob der File größer ist als vorgegebene Uploadgröße

        var upload_max_filesize_php_ini = cgJsClass.gallery.vars.php_upload_max_filesize;

        if(isImage==true){
            var upload_max_filesize_user_config = cgJsData[gid].options.general.PostMaxMB;
            var ActivatePostMaxMB = cgJsData[gid].options.general.ActivatePostMaxMB;
        }else{
            var upload_max_filesize_user_config = cgJsData[gid].options.general.PostMaxMBfile;
            var ActivatePostMaxMB = cgJsData[gid].options.general.ActivatePostMaxMBfile;
        }

        if(ActivatePostMaxMB!='1'){
            upload_max_filesize_user_config = upload_max_filesize_php_ini;
        }

        // PHP ini configuration will be always prefered
        if(upload_max_filesize_php_ini < upload_max_filesize_user_config){
            var upload_max_filesize = upload_max_filesize_php_ini;
        }
        else{
            var upload_max_filesize = upload_max_filesize_user_config;
        }

        //alert(upload_max_filesize);
        // Wenn Null dann sozusagen unlimited
        if(upload_max_filesize==0){upload_max_filesize=upload_max_filesize_php_ini;}
        //alert(upload_max_filesize);

        // alert("Post max size:"+upload_max_filesize);

        //alert(upload_max_filesize);

        // alert('file: '+file);
        var sizePic = file.size;

        //Umwandeln in MegaByte
        sizePic = sizePic/1000000;

        // alert(all_files.length);
        //alert("Aktuelle Größe: "+sizePic);

        var isSelectedFileToLarge = false;

        if (sizePic >= upload_max_filesize && !isFileTypeNotAllowed) {

            var cg_file_size_to_big = cgJsClass.gallery.language[gid].TheFileYouChoosedIsToBigMaxAllowedSize;

            $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_file_size_to_big+': '+upload_max_filesize+'MB');
            cgJsData[gid].vars.upload.file_upload_failed = 1;
            $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error');
            cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);

            isSelectedFileToLarge = true;

        }


        if(!isSelectedFileToLarge && cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution!=1){

            $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').removeClass('cg_form_div_error_file_resolution');
            $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');
        }

        // Überprüfen ob der File größer ist als vorgegebene Uploadgröße --- ENDE

        if(ActivateBulkUpload==1){

            if(cgJsData[gid].vars.upload.all_files_length<BulkUploadMinQuantity && isOnSubmit){
                var cg_language_BulkUploadLowQuantityIs = cgJsClass.gallery.language[gid].BulkUploadLowQuantityIs;
                $mainCGdivUploadForm.find('.cg_form_upload_submit_div .cg_input_error').removeClass('cg_hide').text(''+cg_language_BulkUploadLowQuantityIs+': '+BulkUploadMinQuantity+'');
                //$mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div .cg_input_error').removeClass('cg_hide').text('' + cg_language_BulkUploadLowQuantityIs + ': ' + BulkUploadMinQuantity + '');
                cgJsData[gid].vars.upload.file_upload_failed = 1;
                $mainCGdivUploadForm.find('.cg_form_div.cg_form_upload_submit_div').addClass('cg_form_div_error');
                // $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div').addClass('cg_form_div_error');
                cgJsClass.gallery.upload.functions.preventDefault(e,gid,undefined,isOnSubmit,additionalFilesOrder);
            }else if(cgJsData[gid].vars.upload.all_files_length>BulkUploadQuantity){
                var cg_language_BulkUploadQuantityIs = cgJsClass.gallery.language[gid].BulkUploadQuantityIs;
                //$mainCGdivUploadForm.find('.cg_form_upload_submit_div .cg_input_error').removeClass('cg_hide').text(''+cg_language_BulkUploadQuantityIs+': '+BulkUploadQuantity+'');
                $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div .cg_input_error').removeClass('cg_hide').text('' + cg_language_BulkUploadQuantityIs + ': ' + BulkUploadQuantity + '');
                cgJsData[gid].vars.upload.file_upload_failed = 1;
                //$mainCGdivUploadForm.find('.cg_form_div.cg_form_upload_submit_div').addClass('cg_form_div_error');
                $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div').addClass('cg_form_div_error');
                cgJsClass.gallery.upload.functions.preventDefault(e,gid,undefined,isOnSubmit,additionalFilesOrder);
            }

        }

        // Überprüfen ob Bulk Upload aktiviert ist und die Anzahl wieviel Bilder hochgeladen werden können --- ENDE

        // überprüfen auflösung für jpg
        // Check the resolution of a pic

        if (fileType == 'image/jpeg' && restrictJpg == 1 && !isSelectedFileToLarge && !isFileTypeNotAllowed) {

            var _URL = window.URL || window.webkitURL;

            var img;
            if (file) {
                img = new Image();
                // Aufgrund onload findet diese Prüfung als aller letztens staat!
                img.onload = function () {
                    var isResolutionFail = false;

                    if (this.width > MaxResJPGwidth && MaxResJPGwidth!=0) {

                        //var cg_to_high_resolution = $("#cg_to_high_resolution").val();
                        //var cg_max_allowed_resolution_jpg = $("#cg_max_allowed_resolution_jpg").val();
                        var cg_max_allowed_width_jpg = cgJsClass.gallery.language[gid].MaximumAllowedWidthForJPGsIs;
                        //alert(cg_max_allowed_width_jpg);
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text(''+cg_max_allowed_width_jpg+': '+MaxResJPGwidth+'px');
                        cgJsData[gid].vars.upload.file_upload_failed = 1;
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 1;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                        isResolutionFail = true;

                    }

                    if (this.height > MaxResJPGheight && MaxResJPGheight!=0) {

                        var cg_max_allowed_height_jpg = cgJsClass.gallery.language[gid].MaximumAllowedHeightForJPGsIs;
                        //alert(cg_max_allowed_height_jpg);
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text(''+cg_max_allowed_height_jpg+': '+MaxResJPGheight+'px');
                        cgJsData[gid].vars.upload.file_upload_failed = 1;
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 1;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                        isResolutionFail = true;


                    }


                    cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_not_loaded = 0;

                    if (!isResolutionFail){
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 0;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div.cg_form_div_error.cg_form_div_error_file_resolution').removeClass('cg_form_div_error cg_form_div_error_file_resolution');
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');
                    }


                };

                img.src = _URL.createObjectURL(file);

            }

        }

        // überprüfen auflösung für png
        if (fileType == 'image/png' && restrictPng == 1 && !isSelectedFileToLarge) {

            if(isOnChange){
                cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_not_loaded = 1;
            }

            var _URL = window.URL || window.webkitURL;

            var img;
            if (file) {
                img = new Image();
                // Aufgrund onload findet diese Prüfung als aller letztens staat!
                img.onload = function () {
                    //alert("testRES"+this.width + " " + this.height);
                    var isResolutionFail = false;

                    if (this.width > MaxResPNGwidth  && MaxResPNGwidth!=0) {

                        var cg_max_allowed_width_png = cgJsClass.gallery.language[gid].MaximumAllowedWidthForPNGsIs;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text(''+cg_max_allowed_width_png+': '+MaxResPNGwidth+'px');
                        cgJsData[gid].vars.upload.file_upload_failed = 1;
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 1;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                        //alert('geklappt!res');
                        isResolutionFail = true;

                    }

                    if (this.height > MaxResPNGheight  && MaxResPNGheight!=0) {

                        var cg_max_allowed_height_png = cgJsClass.gallery.language[gid].MaximumAllowedHeightForPNGsIs;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text(''+cg_max_allowed_height_png+': '+MaxResPNGheight+'px');
                        cgJsData[gid].vars.upload.file_upload_failed = 1;
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 1;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                        //alert('geklappt!res');
                        isResolutionFail = true;

                    }

                    cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_not_loaded = 0;

                    if (!isResolutionFail){
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 0;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div.cg_form_div_error.cg_form_div_error_file_resolution').removeClass('cg_form_div_error cg_form_div_error_file_resolution');
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');
                    }


                };

                img.src = _URL.createObjectURL(file);

            }

        }

        // überprüfen auflösung für gif
        if (fileType == 'image/gif' && restrictGif == 1 && !isSelectedFileToLarge) {

            var _URL = window.URL || window.webkitURL;

            var img;
            if (file) {
                img = new Image();
                // Aufgrund onload findet diese Prüfung als aller letztens staat!
                img.onload = function () {
                    //alert("testRES"+this.width + " " + this.height);
                    var isResolutionFail = false;

                    if (this.width > MaxResGIFwidth && MaxResGIFwidth!=0) {

                        var cg_max_allowed_width_gif = cgJsClass.gallery.language[gid].MaximumAllowedWidthForGIFsIs;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text(''+cg_max_allowed_width_gif+': '+MaxResGIFwidth+'px');
                        cgJsData[gid].vars.upload.file_upload_failed = 1;
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 1;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                        isResolutionFail = true;


                    }

                    if (this.height > MaxResGIFheight && MaxResGIFheight!=0) {

                        var cg_max_allowed_height_gif = cgJsClass.gallery.language[gid].MaximumAllowedHeightForGIFsIs;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text(''+cg_max_allowed_height_gif+': '+MaxResGIFheight+'px');
                        cgJsData[gid].vars.upload.file_upload_failed = 1;
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 1;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                        isResolutionFail = true;

                    }

                    cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_not_loaded = 0;

                    if (!isResolutionFail){
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 0;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div.cg_form_div_error.cg_form_div_error_file_resolution').removeClass('cg_form_div_error cg_form_div_error_file_resolution');
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');
                    }


                };

                img.src = _URL.createObjectURL(file);

            }

        }

        // überprüfen auflösung für image/x-icon
        if (fileType == 'image/x-icon' && restrictIco == 1 && !isSelectedFileToLarge) {

            var _URL = window.URL || window.webkitURL;

            var img;
            if (file) {
                img = new Image();
                // Aufgrund onload findet diese Prüfung als aller letztens staat!
                img.onload = function () {
                    //alert("testRES"+this.width + " " + this.height);
                    var isResolutionFail = false;

                    if (this.width > MaxResICOwidth && MaxResICOwidth!=0) {
                        var cg_max_allowed_width_ico = cgJsClass.gallery.language[gid].MaximumAllowedWidthForICOsIs;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text(''+cg_max_allowed_width_ico+': '+MaxResICOwidth+'px');
                        cgJsData[gid].vars.upload.file_upload_failed = 1;
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 1;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                        isResolutionFail = true;
                    }

                    if (this.height > MaxResICOheight && MaxResICOheight!=0) {
                        var cg_max_allowed_height_ico = cgJsClass.gallery.language[gid].MaximumAllowedHeightForICOsIs;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text(''+cg_max_allowed_height_ico+': '+MaxResICOheight+'px');
                        cgJsData[gid].vars.upload.file_upload_failed = 1;
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 1;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid,$cg_form_div_image_step,isOnSubmit,additionalFilesOrder);
                        isResolutionFail = true;
                    }

                    cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_not_loaded = 0;

                    if (!isResolutionFail){
                        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution = 0;
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).closest('.cg_form_div.cg_form_div_error.cg_form_div_error_file_resolution').removeClass('cg_form_div_error cg_form_div_error_file_resolution');
                        $cg_form_div_image_step.find(cg_form_div_file_error_target).parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');
                    }
                };

                img.src = _URL.createObjectURL(file);

            }

        }

        if(!cgJsData[gid].vars.upload.file_upload_failed){
            var fileReaderBase64 = new FileReader(file);
            fileReaderBase64.readAsDataURL(file);

            $cg_form_div_image_step.find('.cg_input_image_upload_label').addClass('cg_opacity_0');

            if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
                $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real[data-cg-additional-files-order="'+additionalFilesOrder+'"] .cg_form_div_image_upload_preview').removeClass('cg_hide').append(
                    $(cgJsClass.gallery.upload.vars.previewContainerWithLoader).attr('id','cg_form_div_image_upload_preview_div_container'+$cg_form_div_image_step.attr('data-cg-index'))
                );
            }else{
                $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').removeClass('cg_hide').append(
                    $(cgJsClass.gallery.upload.vars.previewContainerWithLoader).attr('id','cg_form_div_image_upload_preview_div_container'+$cg_form_div_image_step.attr('data-cg-index'))
                );
            }

            cgJsClass.gallery.upload.functions.previewOnload(fileReaderBase64,$cg_form_div_image_step.attr('data-cg-index'),$mainCGdivUploadForm,$cg_form_div_image_step,gid,file,fileType,additionalFilesOrder);

        }else{
            if($cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_error')){
                if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
                    $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real[data-cg-additional-files-order="'+additionalFilesOrder+'"] .cg_form_div_image_upload_preview');
                }else{
                    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview:last-child').addClass('cg_hide');
                }
            }
        }

        if(isOnSubmit===true && stepNumber == stepsLength){
            cgJsClass.gallery.upload.functions.submitForm(e,$,gid,isOnSubmit,stepNumber,stepsLength,$mainCGdivUploadForm);
        }

    }

}