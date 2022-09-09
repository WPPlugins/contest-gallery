cgJsClass.gallery.upload.events.initFileUpload = function ($) {

    $(document).on('click','.cg_form_div_additional_file_container.cg_form_div_additional_file_container_real',function (e) {
        if($(e.target).hasClass('cg_form_div_image_drag') || $(e.target).hasClass('cg_form_div_image_remove')){return;}
        var gid = $(this).closest('.mainCGdivUploadForm').attr('data-cg-gid');
        //console.log('.cg_form_div_additional_file_container.cg_form_div_additional_file_container_real');
        //console.log($(this));
        cgJsData[gid].vars.upload.additionalFilesOrderClicked = $(this).attr('data-cg-additional-files-order');
        $(this).closest('.cg_form_div_image_upload').find('.cg_form_div_additional_file_container_add .cg_input_image_upload_input_additional_files_single').click();
    });

    $(document).on('change','.mainCGdivUploadFormAjax input[type="file"].cg_input_image_upload_id_in_gallery:not(.cg_input_image_upload_id_in_gallery_upload_bulk)',function (e) {
        var gid = $(this).attr('data-cg-gid');
        var $mainCGdivUploadForm = $(this).closest('.mainCGdivUploadForm');
        var $cg_form_div_image_step = $(this).closest('.cg_form_div_image_step');

        if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles') && $(this).hasClass('cg_input_image_upload_input_additional_files_single')){
            $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real[data-cg-additional-files-order="'+cgJsData[gid].vars.upload.additionalFilesOrderClicked+'"]').find('.cg_input_error').removeClass('cg_form_div_error_file_resolution').addClass('cg_hide');
        }else{
            if(!$mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
                $(this).closest('.cg_form_div').removeClass('cg_form_div_error cg_form_div_error_file_resolution').find('.cg_input_error').removeClass('cg_form_div_error_file_resolution').addClass('cg_hide');
            }
        }

        cgJsClass.gallery.views.fullscreen.fullScreenBodyCheck(cgJsClass.gallery.vars.dom.body);

        cgJsData[gid].vars.upload.validationResult = true;

        var isShowTotalAmountOfUserImagesMessage = false;

        var filesCountUser = parseInt(cgJsData[gid].vars.upload.UploadedUserFilesAmount);
        var filesCountUserLeft = cgJsData[gid].options.pro.RegUserMaxUpload-filesCountUser;
        if(filesCountUserLeft<0){
            filesCountUserLeft = 0;
        }

        if($cg_form_div_image_step.hasClass('cg_form_div_image_step_single_image_cloned') ){// then must be bulk upload
            if(typeof $cg_form_div_image_step.attr('data-cg-clone-index') != 'undefined'){
                if(cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray.indexOf($cg_form_div_image_step.attr('data-cg-clone-index')) > -1){// then must be fail at this step before and because of start again this fail can be reseted
                    cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray.splice(cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray.indexOf($cg_form_div_image_step.attr('data-cg-clone-index')), 1);
                }
            }
        }

        if($(this).val()){
            var all_files = $(this).get(0).files;
            if(cgJsData[gid].options.pro.RegUserUploadOnly>=1 && cgJsData[gid].options.pro.RegUserMaxUpload>=1 && !$(this).closest('.mainCGdivUploadFormBulk').length){
                // var filesCountUser = 3;
                if (filesCountUser+cgJsData[gid].vars.upload.all_files_length+all_files.length > cgJsData[gid].options.pro.RegUserMaxUpload) {
                    isShowTotalAmountOfUserImagesMessage = true;
                }
            }
        }else{
            if(cgJsData[gid].options.pro.RegUserUploadOnly>=1 && cgJsData[gid].options.pro.RegUserMaxUpload>=1){
                var filesCountUser = parseInt(cgJsData[gid].vars.upload.UploadedUserFilesAmount);
                // var filesCountUser = 3;
                if (filesCountUser+cgJsData[gid].vars.upload.all_files_length >= cgJsData[gid].options.pro.RegUserMaxUpload) {
                    isShowTotalAmountOfUserImagesMessage = true;
                }
            }
        }

        if(isShowTotalAmountOfUserImagesMessage){
            $(this).val('');
            $mainCGdivUploadForm.find('.cg_input_image_upload_id_in_gallery').parent().find('.cg_input_error').removeClass('cg_hide').html(
                ''+cgJsClass.gallery.language[gid].MaximumAmountOfUploadsIs+': '+cgJsData[gid].options.pro.RegUserMaxUpload+'<br>'+
                ''+cgJsClass.gallery.language[gid].YouHaveAlreadyUploaded+': '+filesCountUser+'<br>'+
                ''+cgJsClass.gallery.language[gid].MaximumAmountOfUploadsLeftForYou+': '+filesCountUserLeft+'<br>'
            );
            cgJsData[gid].vars.upload.file_upload_failed = 1;
            $cg_form_div_image_step.find('.cg_input_image_upload_id_in_gallery').closest('.cg_form_div').addClass('cg_form_div_error');
            cgJsClass.gallery.upload.functions.preventDefault(e,gid);
            return;
        }

        if($(this).val()){
            if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
                $cg_form_div_image_step.attr('data-cg-files-index',0);// generally 0 for not bulk upload
                if($(this).hasClass('cg_input_image_upload_input_additional_files_single')){// then existing preview clicked and input will be changed
                    //var all_files = $cg_form_div_image_step.find('.cg_form_div_additional_file_container_add .cg_input_image_upload_input_additional_files_single')[0].files;
                    $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real[data-cg-additional-files-order="'+cgJsData[gid].vars.upload.additionalFilesOrderClicked+'"] .cg_form_div_image_upload_preview').empty();
                    cgJsClass.gallery.upload.validation.checkPicCgGalleryUpload($,e,gid,$(this),true,$cg_form_div_image_step,undefined,undefined,undefined,$mainCGdivUploadForm,all_files[0],cgJsData[gid].vars.upload.additionalFilesOrderClicked);
                }else{// then for multiple images
                    for (var index in all_files){
                        if(!all_files.hasOwnProperty(index)){break;}
                        if($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length && ((parseInt($cg_form_div_image_step.attr('data-cg-additional-files-count'))+(1))<=$cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length)){
                            cgJsClass.gallery.upload.functions.hideShowAdditionalFileContainerAdd($cg_form_div_image_step);
                        }else{
                            $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').removeClass('cg_form_div_additional_file_container_real_last');
                            var additionalFilesOrder = ($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length+1);
                            var $cg_form_div_additional_file_container_to_clone = $cg_form_div_image_step.find('.cg_form_div_additional_file_container_to_clone');
                            var $cg_form_div_additional_file_container_clone = $cg_form_div_additional_file_container_to_clone.clone();
                            $cg_form_div_additional_file_container_clone.removeClass('cg_hide cg_form_div_additional_file_container_to_clone').addClass('cg_form_div_additional_file_container_real cg_form_div_additional_file_container_real_last');
                            $cg_form_div_additional_file_container_clone.removeClass('cg_success').attr('data-cg-additional-files-order',additionalFilesOrder);
                            $cg_form_div_additional_file_container_clone.find('.cg_form_div_image_position').text(additionalFilesOrder);
                            $cg_form_div_additional_file_container_clone.insertBefore($cg_form_div_image_step.find('.cg_form_div_additional_file_container_add'));
                            $cg_form_div_additional_file_container_clone.find('.cg_form_div_image_upload_preview').empty();
                            cgJsClass.gallery.upload.functions.hideShowAdditionalFileContainerAdd($cg_form_div_image_step);
                            cgJsClass.gallery.upload.validation.checkPicCgGalleryUpload($,e,gid,$(this),true,$cg_form_div_image_step,undefined,undefined,undefined,$mainCGdivUploadForm,all_files[index],additionalFilesOrder);
                        }
                    }
                }
                $cg_form_div_image_step.find('.cg_form_div_image_upload > .cg_input_image_upload_label').addClass('cg_hide');
                $cg_form_div_image_step.find('.cg_form_div_image_upload > .cg_hide_image_upload').addClass('cg_hide');
                $cg_form_div_image_step.get(0).scrollIntoView();
            }else{
                $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').empty();
                //var all_files = $cg_form_div_image_step.find('.cg_input_image_upload_id_in_gallery')[0].files;
                if(all_files.length<1){
                    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').addClass('cg_hide');
                }else{
                    //$mainCGdivUploadForm.find('.cg_form_div_image_upload_preview').removeClass('cg_hide');
                }
                cgJsClass.gallery.upload.validation.checkPicCgGalleryUpload($,e,gid,$(this),true,$cg_form_div_image_step,undefined,undefined,undefined,$mainCGdivUploadForm,all_files[0]);
                $cg_form_div_image_step.get(0).scrollIntoView();
            }
        }else{
            if($(this).hasClass('cg_input_image_upload_input_additional_files')){
                return;
            }{
                var cg_no_picture_is_choosed = cgJsClass.gallery.language[gid].ChooseYourImage;
                $cg_form_div_image_step.find('.cg_input_image_upload_id_in_gallery').parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_no_picture_is_choosed+'');
                cgJsData[gid].vars.upload.file_upload_failed = 1;
                $cg_form_div_image_step.find('.cg_input_image_upload_id_in_gallery').closest('.cg_form_div').addClass('cg_form_div_error');
                $cg_form_div_image_step.find('.cg_form_div_image_upload_preview ').addClass('cg_hide').css('background-image','');
                cgJsClass.gallery.upload.functions.preventDefault(e,gid);
                if($cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added')){
                    $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');
                    cgJsData[gid].vars.upload.all_files_length--;
                }
                delete cgJsData[gid].vars.upload.files[$cg_form_div_image_step.attr('data-cg-files-index')];
            }
        }

    });

}
