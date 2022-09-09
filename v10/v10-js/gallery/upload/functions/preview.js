cgJsClass.gallery.upload.functions.previewOnload = function (fileReaderBase64,index,$mainCGdivUploadForm,$cg_form_div_image_step,gid,file,fileType,additionalFilesOrder) {

    var BulkUploadQuantity = cgJsData[gid].options.general.BulkUploadQuantity;
    var BulkUploadMinQuantity = cgJsData[gid].options.general.BulkUploadMinQuantity;

    // Wenn Null dann sozusagen unlimited
    if(BulkUploadQuantity==0){BulkUploadQuantity=1000;}
    if(BulkUploadMinQuantity==0){BulkUploadMinQuantity=1;}

    $cg_form_div_image_step.find('.cg_input_image_upload_label').addClass('cg_opacity_0');
    fileReaderBase64.onload = function () {

        var base64url = this.result;

        setTimeout(function () {
            // then fail!!!!
            if(
                ( $cg_form_div_image_step.hasClass('cg_form_div_image_step_single_image_cloned') && cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray.indexOf($cg_form_div_image_step.attr('data-cg-clone-index'))>-1 )// bulk variant first check
                ||
                (!$cg_form_div_image_step.hasClass('cg_form_div_image_step_single_image_cloned') && cgJsData[gid].vars.upload.file_upload_failed )
            )
            {
                $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').addClass('cg_hide');
                $cg_form_div_image_step.find('.cg_input_image_upload_label').removeClass('cg_opacity_0');
            }else{

                var $cg_form_div_additional_file_container = undefined;
                var cg_form_div_additional_file_container_to_insert = '';

                if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
                    cg_form_div_additional_file_container_to_insert = '.cg_form_div_additional_file_container_real[data-cg-additional-files-order="'+additionalFilesOrder+'"] ';
                    $cg_form_div_additional_file_container = $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real[data-cg-additional-files-order="'+additionalFilesOrder+'"]');
                    $cg_form_div_additional_file_container.addClass('cg_success');
                }

                $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child').removeClass('cg_hide');
                $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child').find('#cg_form_div_image_upload_preview_div_container' + index).removeClass('cg_form_div_skeleton_box');

                if(!$cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added')){
                    cgJsData[gid].vars.upload.all_files_length++;
                }

                $cg_form_div_image_step.find('.cg_form_div_image_upload').addClass('cg_form_div_image_upload_added');

                if(fileType=='application/pdf'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_pdf');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='application/x-zip-compressed'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_zip');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='text/plain'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_txt');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='application/msword'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_doc');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='application/vnd.openxmlformats-officedocument.wordprocessingml.document'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_docx');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='application/vnd.ms-excel'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_xls');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_xlsx');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='text/csv'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_csv');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='audio/mpeg'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_mp3');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='audio/x-m4a'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_m4a');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='audio/ogg'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_ogg');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='audio/wav'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_wav');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='video/mp4'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_mp4');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='video/quicktime'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_mov');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='video/webm'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_webm');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='application/vnd.ms-powerpoint'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_ppt');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else if(fileType=='application/vnd.openxmlformats-officedocument.presentationml.presentation'){
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container cg_form_div_alternative_file_upload_preview_div_container_pptx');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                }else{
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).append(
                        jQuery('<div class="cg_form_div_image_upload_preview_img" />').css({
                            'background': 'url("' + base64url + '") no-repeat center center',
                            'display': 'none'
                        })
                    );
                }

                if(!$cg_form_div_additional_file_container){
                    var $cg_input_image_upload_label = $cg_form_div_image_step.find('.cg_input_image_upload_label').clone();
                    $cg_input_image_upload_label.removeClass('cg_hide cg_input_image_upload_label').addClass('cg_input_image_upload_label_preview').text('');
                    $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child #cg_form_div_image_upload_preview_div_container' + index).prepend(
                        $cg_input_image_upload_label
                    );
                }
                $cg_form_div_image_step.find(cg_form_div_additional_file_container_to_insert+'.cg_form_div_image_upload_preview:last-child .cg_form_div_image_upload_preview_img').fadeIn();

                $cg_form_div_image_step.find('.cg_form_div_inputs_container').slideDown(function (){
                    $mainCGdivUploadForm.find('.cg_form_upload_submit_div').removeClass('cg_hide');
                    $cg_form_div_image_step.find('.cg_form_div_image_remove').removeClass('cg_hide');
                });
                if($cg_form_div_additional_file_container){
                    if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormBulk')){
                        // #toDo!
                    }else{
                        cgJsData[gid].vars.upload.filesIndex = 0;
                        if(typeof cgJsData[gid].vars.upload.fileAdditionalFiles[0]=='undefined'){cgJsData[gid].vars.upload.fileAdditionalFiles[0]={};}
                    }
                    cgJsData[gid].vars.upload.fileAdditionalFiles[0][additionalFilesOrder] = file;
                    cgJsClass.gallery.upload.functions.hideShowDragAndDropAndMakeSortableAdditionalFileContainers($cg_form_div_image_step);

                    $cg_form_div_image_step.find('.cg_form_div_image_upload > label').addClass('cg_hide');
                    cgJsClass.gallery.upload.functions.hideShowAdditionalFileContainerAdd($cg_form_div_image_step);
                    $cg_form_div_image_step.find('.cg_form_div_image_upload  > .cg_input_error').addClass('cg_hide');
                    $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_error');
                }else{
                    // delete index before first
                    delete cgJsData[gid].vars.upload.files[$cg_form_div_image_step.attr('data-cg-files-index')];
                    cgJsData[gid].vars.upload.filesIndex++;
                    cgJsData[gid].vars.upload.files[cgJsData[gid].vars.upload.filesIndex] = file;
                    $cg_form_div_image_step.attr('data-cg-files-index',cgJsData[gid].vars.upload.filesIndex);
                }

                if(!(cgJsData[gid].vars.upload.all_files_length<BulkUploadMinQuantity) && !(cgJsData[gid].vars.upload.all_files_length>BulkUploadQuantity)){
                    $mainCGdivUploadForm.find('.cg_form_upload_submit_div .cg_input_error').addClass('cg_hide');
                }

                $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk_captcha').removeClass('cg_hide');

                var $cg_input_date_class = $cg_form_div_image_step.find('.cg_input_date_class');
                if($cg_input_date_class.length){
                    cgJsClass.gallery.upload.functions.initInputDate(jQuery,$cg_input_date_class,undefined,undefined,true);
                }

            }
        }, 1000);
        // this.result.split('data:application/pdf;base64,')[1];
    };

};