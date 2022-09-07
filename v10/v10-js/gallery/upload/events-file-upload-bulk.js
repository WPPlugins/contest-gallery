cgJsClass.gallery.upload.events.initFileUploadBulk = function ($) {

    $(document).on('change','.mainCGdivUploadFormAjax input[type="file"].cg_input_image_upload_id_in_gallery_upload_bulk',function (e) {

        $(this).closest('.cg_form_div').removeClass('cg_form_div_error cg_form_div_error_file_resolution').find('.cg_input_error').removeClass('cg_form_div_error_file_resolution').addClass('cg_hide');

        cgJsClass.gallery.views.fullscreen.fullScreenBodyCheck(cgJsClass.gallery.vars.dom.body);

        var gid = $(this).attr('data-cg-gid');

        cgJsData[gid].vars.upload.validationResult = true;

        var $cg_form_div_image_step = $(this).closest('.cg_form_div_image_step');
        var $mainCGdivUploadForm = $(this).closest('.mainCGdivUploadForm');

        var BulkUploadQuantity = cgJsData[gid].options.general.BulkUploadQuantity;
        // Wenn Null dann sozusagen unlimited
        if(BulkUploadQuantity==0){BulkUploadQuantity=1000;}

        var filesCountUser = parseInt(cgJsData[gid].vars.upload.UploadedUserFilesAmount);
        var filesCountUserLeft = cgJsData[gid].options.pro.RegUserMaxUpload-filesCountUser;
        if(filesCountUserLeft<0){
            filesCountUserLeft = 0;
        }

        var isShowBulkUploadMessage = false;
        var isShowTotalAmountOfUserImagesMessage = false;
        //cgJsData[gid].options.pro.RegUserMaxUpload = 4;
        if($(this).val()){
            var all_files = $cg_form_div_image_step.find('.cg_input_image_upload_id_in_gallery_upload_bulk')[0].files;
            if(all_files.length + cgJsData[gid].vars.upload.all_files_length>BulkUploadQuantity){
                isShowBulkUploadMessage = true;
            }
            if(cgJsData[gid].options.pro.RegUserUploadOnly>=1 && cgJsData[gid].options.pro.RegUserMaxUpload>=1){
                if (filesCountUser+cgJsData[gid].vars.upload.all_files_length+all_files.length > cgJsData[gid].options.pro.RegUserMaxUpload) {
                    isShowTotalAmountOfUserImagesMessage = true;
                }
            }
        }else{
            // here this condition is done with equal in another processing steps without equal
            if(cgJsData[gid].vars.upload.all_files_length>=BulkUploadQuantity){
                isShowBulkUploadMessage = true;
            }
            if(cgJsData[gid].options.pro.RegUserUploadOnly>=1 && cgJsData[gid].options.pro.RegUserMaxUpload>=1){
                if (filesCountUser+cgJsData[gid].vars.upload.all_files_length >= cgJsData[gid].options.pro.RegUserMaxUpload) {
                    isShowTotalAmountOfUserImagesMessage = true;
                }
            }
        }

        if(isShowTotalAmountOfUserImagesMessage){
            $(this).val('');
            $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div .cg_input_error').removeClass('cg_hide').html(
                ''+cgJsClass.gallery.language[gid].MaximumAmountOfUploadsIs+': '+cgJsData[gid].options.pro.RegUserMaxUpload+'<br>'+
                ''+cgJsClass.gallery.language[gid].YouHaveAlreadyUploaded+': '+filesCountUser+'<br>'+
                ''+cgJsClass.gallery.language[gid].MaximumAmountOfUploadsLeftForYou+': '+filesCountUserLeft+'<br>'
            );
            cgJsData[gid].vars.upload.file_upload_failed = 1;
            //$mainCGdivUploadForm.find('.cg_form_div.cg_form_upload_submit_div').addClass('cg_form_div_error');
            $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div').addClass('cg_form_div_error');
            cgJsClass.gallery.upload.functions.preventDefault(e,gid);
            return;
        }

        if(isShowBulkUploadMessage){
            $(this).val('');
            var cg_language_BulkUploadQuantityIs = cgJsClass.gallery.language[gid].BulkUploadQuantityIs;
            //$mainCGdivUploadForm.find('.cg_form_upload_submit_div .cg_input_error').removeClass('cg_hide').text(''+cg_language_BulkUploadQuantityIs+': '+BulkUploadQuantity+'');
            $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div .cg_input_error').removeClass('cg_hide').text('' + cg_language_BulkUploadQuantityIs + ': ' + BulkUploadQuantity + '');
            cgJsData[gid].vars.upload.file_upload_failed = 1;
            //$mainCGdivUploadForm.find('.cg_form_div.cg_form_upload_submit_div').addClass('cg_form_div_error');
            $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div').addClass('cg_form_div_error');
            cgJsClass.gallery.upload.functions.preventDefault(e,gid);
            return;
        }

        if($(this).val()){
            $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').empty();
            var all_files = $cg_form_div_image_step.find('.cg_input_image_upload_id_in_gallery_upload_bulk')[0].files;
            var $files = $cg_form_div_image_step.find('.cg_input_image_upload_id_in_gallery_upload_bulk').prop('files');
            var $cg_form_div_image_step_single_image_to_clone = $mainCGdivUploadForm.find('.cg_form_div_image_step_single_image_to_clone');
            var $cg_form_div_image_step_upload_bulk = $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk');
            if(all_files.length>=1){
                for (var i = 0, len = all_files.length; i < len; i++) {
                    var $cg_form_div_image_step_cloned = $cg_form_div_image_step_single_image_to_clone.clone();
                    $cg_form_div_image_step_cloned.removeClass('cg_form_div_image_step_single_image_to_clone');
                    $cg_form_div_image_step_cloned.addClass('cg_form_div_image_step_single_image_cloned');

                    $cg_form_div_image_step_cloned.insertAfter($cg_form_div_image_step_upload_bulk);
                    $cg_form_div_image_step_cloned.removeClass('cg_hide');
                    cgJsData[gid].vars.upload.clonesIndex++;
                    $cg_form_div_image_step_cloned.attr('data-cg-clone-index',cgJsData[gid].vars.upload.clonesIndex);
                    cgJsClass.gallery.upload.validation.checkPicCgGalleryUpload($,e,gid,$(this),true,$cg_form_div_image_step_cloned,undefined,undefined,undefined,$mainCGdivUploadForm,all_files[i]);
                }
            }
            $mainCGdivUploadForm.find('.cg_form_div_image_step_single_image_cloned').first().get(0).scrollIntoView();
            $(this).val('');
        }else{// then cancel must be clicked
            $cg_form_div_image_step.find('.cg_form_div_image_remove').click();
        }

    });

}
