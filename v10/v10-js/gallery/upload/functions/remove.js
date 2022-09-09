cgJsClass.gallery.upload.functions.removeStandard =  function ($cg_form_div_image_remove,$cg_form_div_image_step) {
    $cg_form_div_image_remove.addClass('cg_hide');
    $cg_form_div_image_step.find('.cg_input_image_upload_label').removeClass('cg_opacity_0');
    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').addClass('cg_hide');
    $cg_form_div_image_step.find('.cg_input_error').addClass('cg_hide');
    $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_error');
    $cg_form_div_image_step.find('.cg_input_image_upload_input').val('');
    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview_img').remove();
};
cgJsClass.gallery.upload.functions.cgImageRemove =  function ($,$cg_form_div_image_remove,$mainCGdivUploadForm,$cg_form_div_image_step,gid) {

    var BulkUploadQuantity = cgJsData[gid].options.general.BulkUploadQuantity;

    if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
        var $cg_form_div_additional_file_container = $cg_form_div_image_remove.closest('.cg_form_div_additional_file_container_real');
        if($mainCGdivUploadForm.hasClass('.mainCGdivUploadFormBulk')){
            // TO DO!
        }else{
            if($cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added') && $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length==1){// then last additional file removed
                $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');
                delete cgJsData[gid].vars.upload.fileAdditionalFiles[$cg_form_div_image_step.attr('data-cg-files-index')][1];
                cgJsData[gid].vars.upload.all_files_length = 0;
                delete cgJsData[gid].vars.upload.files[$cg_form_div_image_step.attr('data-cg-files-index')];
                $cg_form_div_additional_file_container.remove();
                $cg_form_div_image_step.find('.cg_form_div_additional_file_container_add').addClass('cg_hide');
                cgJsClass.gallery.upload.functions.removeStandard($cg_form_div_image_remove,$cg_form_div_image_step);
                $cg_form_div_image_step.find('.cg_form_div_image_upload > .cg_input_image_upload_label').removeClass('cg_hide');// has to be done extra for additional files
            }else{
                delete cgJsData[gid].vars.upload.fileAdditionalFiles[$cg_form_div_image_step.attr('data-cg-files-index')][$cg_form_div_additional_file_container.attr('data-cg-additional-files-order')];
                if($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length==1){
                    cgJsClass.gallery.upload.functions.removeStandard($cg_form_div_image_remove,$cg_form_div_image_step);
                    $cg_form_div_additional_file_container.remove();
                }else{
                    $cg_form_div_additional_file_container.remove();
                    cgJsClass.gallery.upload.functions.sortAdditionalFiles($cg_form_div_image_step,gid);
                    if($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length==1){
                        $cg_form_div_additional_file_container.find('.cg_form_div_image_remove,.cg_form_div_image_position').addClass('cg_hide');
                    }
               }
            }
            cgJsClass.gallery.upload.functions.hideShowAdditionalFileContainerAdd($cg_form_div_image_step);
            cgJsClass.gallery.upload.functions.hideShowDragAndDropAndMakeSortableAdditionalFileContainers($cg_form_div_image_step);
            cgJsClass.gallery.upload.functions.checkImageUploadAdded($cg_form_div_image_step);

            if($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length==0){
                var cg_no_picture_is_choosed = cgJsClass.gallery.language[gid].ChooseYourImage;
                $cg_form_div_image_step.find('.cg_form_div_image_upload  > .cg_input_error').removeClass('cg_hide').text(''+cg_no_picture_is_choosed+'');
                $cg_form_div_image_step.find('.cg_form_div_image_upload').addClass('cg_form_div_error').removeClass('cg_form_div_image_upload_added');
            }

        }
    }else{

        if(cgJsData[gid].vars.upload.all_files_length>BulkUploadQuantity){
            $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div .cg_input_error').addClass('cg_hide');
            $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div').removeClass('cg_form_div_error');
        }

        if($cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added')){
            $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');
            cgJsData[gid].vars.upload.all_files_length--;
        }

        delete cgJsData[gid].vars.upload.files[$cg_form_div_image_step.attr('data-cg-files-index')];

        cgJsClass.gallery.upload.functions.removeStandard($cg_form_div_image_remove,$cg_form_div_image_step);

        if($cg_form_div_image_step.hasClass('cg_form_div_image_step_single_image_multiple')){
            $cg_form_div_image_step.remove();

            /*            $cg_form_div_image_step.find('.cg_form_div_image_remove').addClass('cg_hide');
                        $cg_form_div_image_step.addClass('cg_hide');*/
            if(cgJsData[gid].vars.upload.all_files_length==0){
                $mainCGdivUploadForm.find('.cg_form_upload_submit_div').addClass('cg_hide');
                $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk_captcha').addClass('cg_hide');
            }
        }else{
            $cg_form_div_image_step.find('.cg_form_div_image_remove').addClass('cg_hide');
            if(cgJsData[gid].vars.upload.all_files_length==0){
                $mainCGdivUploadForm.find('.cg_form_upload_submit_div').addClass('cg_hide');
            }
            $cg_form_div_image_step.find('.cg_form_div_inputs_container').slideUp(function (){

            });
        }

    }
};