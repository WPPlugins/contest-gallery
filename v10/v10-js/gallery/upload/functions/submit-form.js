cgJsClass.gallery.upload.functions.submitForm = function (e,$,gid,submit,stepNumber,stepsLength,$mainCGdivUploadForm) {

    //console.trace();

    // Falls das Bild in der Funktion nicht zugelassen wird, wird da der Wert für prevent default auf 1 gesetzt.
    var cg_upload_form_e_prevent_default = cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default;

    if(cg_upload_form_e_prevent_default==1 || cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution==1 || cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_not_loaded==1){

        if(submit){
            $mainCGdivUploadForm.find('.cg_input_error:not(.cg_hide)').first().parent().get(0).scrollIntoView();
        }

        cgJsClass.gallery.upload.functions.preventDefault(e,gid);

        cgJsClass.gallery.upload.functions.resizeVertical($mainCGdivUploadForm);

    }else{
        if(submit===true && stepNumber == stepsLength){
            //console.log(cgJsData[gid].vars.upload.files);
            //console.log(cgJsData[gid].vars.upload.fileAdditionalFiles);

            e.preventDefault();

            // have to be done first before! Before cg_hide is added.
            var uploadFormHeight = $mainCGdivUploadForm.outerHeight();

            $('#mainCGdivUploadFormContainer'+gid).addClass('cg_hide');
            $mainCGdivUploadForm.find('.cg-lds-dual-ring-div-gallery-hide').removeClass('cg_hide');
            $mainCGdivUploadForm.find('.mainCGdivUploadFormResult').addClass('cg_hide');

            var $cg_form_div_image_step_single_image_to_clone = $mainCGdivUploadForm.find('.cg_form_div_image_step_single_image_to_clone');// remove clone first so not required fields will be not send

            if($cg_form_div_image_step_single_image_to_clone.length){
                cgJsClass.gallery.vars.dom.body.append($cg_form_div_image_step_single_image_to_clone);
            }

            // remove all steps with errors on submit
            $mainCGdivUploadForm.find('.cg_form_div.cg_form_div_image_upload.cg_form_div_error').closest('.cg_form_div_image_step').remove();

            cgJsClass.gallery.upload.functions.resizeVertical($mainCGdivUploadForm);

            $mainCGdivUploadForm.get(0).scrollIntoView();

            // most low post_max value this way, when creating form complete new FormData and then appending only the required
            var formPostData = new FormData();

            var formInputArray = [];

            var indexLength = 0;

            $mainCGdivUploadForm.find('.cg_form_div_image_step').each(function (){
                var $step = $(this);
                $step.find('[name*="form_input"]').each(function () {
                    formInputArray.push($(this).val());
                    formPostData.append('form_input['+$step.attr('data-cg-files-index')+'][]', $(this).val());
                });
                indexLength++;
            });

            if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
                if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormBulk')){
                    // #toDo!
                }else{
                    var indexLength = 0;
                    for(var orderKey in cgJsData[gid].vars.upload.fileAdditionalFiles[0]){
                        if(!cgJsData[gid].vars.upload.fileAdditionalFiles[0].hasOwnProperty(orderKey)){
                            break;
                        }
                        formPostData.append('data['+indexLength+'][]', cgJsData[gid].vars.upload.fileAdditionalFiles[0][orderKey]);
                        indexLength++;
                    }
                }
            }else{
                var indexLength = 0;
                for(var index in cgJsData[gid].vars.upload.files){
                    if(!cgJsData[gid].vars.upload.files.hasOwnProperty(index)){
                        break;
                    }
                    formPostData.append('data['+index+'][]', cgJsData[gid].vars.upload.files[index]);
                    indexLength++;
                }
            }

            // important parseInt here, especially because UploadedUserFilesAmount might be string
            cgJsData[gid].vars.upload.UploadedUserFilesAmount = parseInt(cgJsData[gid].vars.upload.UploadedUserFilesAmount) + parseInt(indexLength);
            cgJsClass.gallery.upload.functions.setNewUploadedUserFilesAmountToAllGalleriesWithSameGidRealOnPage($,gid,cgJsData[gid].vars.gidReal);

            formPostData.append('action', 'post_cg_gallery_form_upload');
            formPostData.append('cg_form_submit', 'Upload');
            formPostData.append('GalleryID', cgJsData[gid].vars.gidReal);
            formPostData.append('cg_from_gallery_form_upload', true);
            formPostData.append('cg_upload_action', true);
            formPostData.append('galeryIDuser', gid);
            formPostData.append('check', $mainCGdivUploadForm.find('#cg_check').val());

            if(cgJsData[gid].vars.isOnlyUploadForm){
                formPostData.append('isOnlyUploadForm', true);
            }

            cgJsClass.gallery.upload.vars.activeGalleryId = gid;

            $mainCGdivUploadForm.find('.cg-close-upload-form').addClass('cg_hide');

            // since 22.10.2022 deactivated, because might be irritating
            //$mainCGdivUploadForm.find('.cg-minimize-upload-form').removeClass('cg_hide');

            cgJsClass.gallery.vars.dom.body.addClass('cg_upload_in_progress');

            // if(cgJsData[gid].vars.isOnlyUploadForm){
            $mainCGdivUploadForm.addClass('cg_overflow_hidden');

            // can be removed then, so have not to be unchecked and used again in form if new upload without reload
            $mainCGdivUploadForm.find(".cg_recaptcha_not_a_robot_field").remove();

            //     }

            // AJAX Call - Submit Form
            $.ajax({
                url: post_cg_gallery_form_upload_wordpress_ajax_script_function_name.cg_gallery_form_upload_ajax_url,
                method: 'post',
                data: formPostData,
                /*                data : {
                                    action : 'post_cg_gallery_form_upload',
                                    gid : 111,
                                    pid : 222,
                                    value : 3333
                                },*/
                dataType: null,
                contentType: false,
                processData: false,
                xhr: function() {
                    var myXhr = $.ajaxSettings.xhr();
                    if(myXhr.upload){
                        myXhr.upload.addEventListener('progress',cg_progress, false);
                    }
                    return myXhr;
                }
            }).done(function(response) {

                //    setTimeout(function () {  // for test!!!
                clearInterval(cgJsClass.gallery.upload.vars.slowPercentageUpInterval);
                cgJsClass.gallery.upload.vars.slowPercentageUpStartInitiated = false;
                cgJsClass.gallery.upload.vars.activeGalleryId = 0;

                $mainCGdivUploadForm.find('.cg_form_div_image_step.cg_form_div_image_step_single_image:not(.cg_form_div_image_step_single_image_multiple.cg_form_div_image_step_single_image_to_clone), .cg_form_div_image_step_single_image_cloned').each(function (){
                    cgJsClass.gallery.upload.functions.cgImageRemove($,$(this).find('.cg_form_div_image_remove'),$mainCGdivUploadForm,$(this),gid);
                });

                // reset for sure here additionally
                cgJsData[gid].vars.upload.all_files_length = 0;
                for(var index in cgJsData[gid].vars.upload.files){
                    if(!cgJsData[gid].vars.upload.files.hasOwnProperty(index)){
                        break;
                    }
                    delete cgJsData[gid].vars.upload.files[index];
                }

                var parser = new DOMParser();
                var parsedHtml = parser.parseFromString(response, 'text/html');
                jQuery(parsedHtml).find('script[data-cg-processing="true"]').each(function () {
                    var script = jQuery(this).html();
                    eval(script);
                });

                // google recaptcha reset
                $('#cgRecaptchaNotValidInGalleryFormError'+gid).removeClass('cg_recaptcha_not_valid_in_gallery_form_error_success');

                if($cg_form_div_image_step_single_image_to_clone.length){
                    $cg_form_div_image_step_single_image_to_clone.insertAfter($mainCGdivUploadForm.find('.cg_form_div_image_step.cg_form_div_image_step_upload_bulk'));
                }

                if(cgJsData[gid].vars.upload.doneUploadFailed){
                    cgJsClass.gallery.upload.functions.failFunction($,gid,uploadFormHeight,cgJsData[gid].vars.upload.failMessage);
                    cgJsData[gid].vars.upload.doneUploadFailed = false;
                    $mainCGdivUploadForm.removeClass('cg_overflow_hidden');
                    $mainCGdivUploadForm.removeClass('cg_upload_in_progress');
                    $mainCGdivUploadForm.find('.cg-refresh-upload-form').removeClass('cg_hide');
                    if(!$mainCGdivUploadForm.hasClass('mainCGdivUploadFormOnly')){
                        $mainCGdivUploadForm.find('.cg-close-upload-form').removeClass('cg_hide');
                    }
                    $mainCGdivUploadForm.find('.cg-minimize-upload-form').addClass('cg_hide');
                }else{

                    if(cgJsData[gid].vars.isOnlyUploadForm){

                        if(cgJsClass.gallery.upload.vars.Forward==1){
                            //    $mainCGdivUploadForm.find('.mainCGdivUploadFormResult').text('Upload successful. You will be forwarded, please wait.');
                            //     setTimeout(function (){
                            window.location.href = cgJsClass.gallery.upload.vars.Forward_URL;
                            //     },5000);
                            //        $mainCGdivUploadForm.find('.mainCGdivUploadFormLdsDualRing').addClass('cg_hide');
                            //          $mainCGdivUploadForm.find('.mainCGdivUploadFormResult').css('text-align','center').removeClass('cg_hide');
                        }else{
                            $mainCGdivUploadForm.find('#mainCGdivUploadProgress'+gid).addClass('cg_hide').text('');
                            $mainCGdivUploadForm.find('.mainCGdivUploadFormLdsDualRing').addClass('cg_hide');
                            $mainCGdivUploadForm.find('.mainCGdivUploadFormResult').removeClass('cg_hide');
                            $mainCGdivUploadForm.removeClass('cg_overflow_hidden');
                            $mainCGdivUploadForm.removeClass('cg_upload_in_progress');
                            cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
                            cgJsClass.gallery.vars.dom.body.removeClass('cg_upload_in_progress');
                            if(cgJsData[gid].vars.ShowFormAfterUpload == 1){// important! == 1 has to be checked! because might be "0"
                                $mainCGdivUploadForm.find('.cgGalleryUploadFormTextBefore').addClass('cg_hide');
                                $mainCGdivUploadForm.find('.mainCGdivUploadFormContainer').removeClass('cg_hide');
                                var $mainCGdivUploadFormContainer = $mainCGdivUploadForm.find('.mainCGdivUploadFormContainer');
                                // clean fields
                                $mainCGdivUploadFormContainer.find('.cg_input_image_upload_id_in_gallery, .cg_input_text_class, .cg_textarea_class, .cg_input_url_class').val('');
                                $mainCGdivUploadFormContainer.find('input[type="checkbox"]').prop('checked',false);
                                $mainCGdivUploadFormContainer.find('option:selected').prop('selected',false);
                            }

                        }
                    }else{

                        $mainCGdivUploadForm.removeClass('cg_overflow_hidden');

                        $mainCGdivUploadForm.find('#mainCGdivUploadProgress'+gid).addClass('cg_hide').text('');

                        $mainCGdivUploadForm.show();

                        $mainCGdivUploadForm.removeClass('cg_disabled').css('height','unset').find('.cg-lds-dual-ring-div-gallery-hide').addClass('cg_hide');

                        var $mainCGdivUploadFormContainer = $mainCGdivUploadForm.find('.mainCGdivUploadFormContainer');
                        $mainCGdivUploadFormContainer.addClass('cg_hide');

                        // clean fields
                        $mainCGdivUploadFormContainer.find('.cg_input_image_upload_id_in_gallery, .cg_input_text_class, .cg_textarea_class, .cg_input_url_class').val('');
                        $mainCGdivUploadFormContainer.find('input[type="checkbox"]').prop('checked',false);
                        $mainCGdivUploadFormContainer.find('option:selected').prop('selected',false);

                        //$('#mainCGdivUploadFormResult'+gid).append($('<div/>').html(cgJsData[gid].options.pro.GalleryUploadConfirmationText).text().replace(/&nbsp;/g,"<br/><br/><br/>"));
                        $('#mainCGdivUploadFormResult'+gid).removeClass('cg_hide');
                        var mainCGdivUploadForm = $('#mainCGdivUploadForm'+gid);
                        cgJsClass.gallery.upload.functions.resizeVertical(mainCGdivUploadForm);

                        $('#cgSearchInput'+gid).val('');

                        $mainCGdivUploadForm.removeClass('cg_upload_in_progress');
                        cgJsClass.gallery.vars.dom.html.addClass('cg_no_scroll');

                        cgJsClass.gallery.vars.dom.body.addClass('cg_uncloseable');
                        cgJsClass.gallery.vars.dom.body.removeClass('cg_upload_in_progress');

                        $mainCGdivUploadForm.find('.cg-refresh-upload-form').removeClass('cg_hide');
                        if(!$mainCGdivUploadForm.hasClass('mainCGdivUploadFormOnly')){
                            $mainCGdivUploadForm.find('.cg-close-upload-form').removeClass('cg_hide');
                        }
                        $mainCGdivUploadForm.find('.cg-minimize-upload-form').addClass('cg_hide');

                        setTimeout(function () {
                            cgJsClass.gallery.vars.dom.body.removeClass('cg_uncloseable');
                        },3000);

                        //     },7000);

                    }

                }

            }).fail(function(xhr, status, error) {

                $mainCGdivUploadForm.removeClass('cg_upload_in_progress');
                cgJsClass.gallery.vars.dom.html.addClass('cg_no_scroll');

                clearInterval(cgJsClass.gallery.upload.vars.slowPercentageUpInterval);
                cgJsClass.gallery.upload.vars.slowPercentageUpStartInitiated = false;
                cgJsClass.gallery.upload.vars.activeGalleryId = 0;
                cgJsClass.gallery.upload.functions.failFunction($,gid,uploadFormHeight);
                jQuery('#mainCGdivUploadProgress'+gid).addClass('cg_hide').text('');

                cgJsClass.gallery.vars.dom.body.addClass('cg_uncloseable');
                cgJsClass.gallery.vars.dom.body.removeClass('cg_upload_in_progress');

                $mainCGdivUploadForm.find('.cg-refresh-upload-form').removeClass('cg_hide');
                if(!$mainCGdivUploadForm.hasClass('mainCGdivUploadFormOnly')){
                    $mainCGdivUploadForm.find('.cg-close-upload-form').removeClass('cg_hide');
                }
                $mainCGdivUploadForm.find('.cg-minimize-upload-form').addClass('cg_hide');

                setTimeout(function () {
                    cgJsClass.gallery.vars.dom.body.removeClass('cg_uncloseable');
                },3000);

            }).always(function() {

            });

        }
    }

}