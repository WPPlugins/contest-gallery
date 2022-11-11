cgJsClass.gallery.upload.functions.initInputDate = function ($,inputSelector,valueToSet,cgCenterDivClasses,isFromBulkUploadNewImageAdded){// if inputSelector then must be from user gallery edit
        var inputSelectorToCheck = '.cg_input_date_class';
        if(inputSelector){
            inputSelectorToCheck=inputSelector;
            // has to be done, because a clone might be forwarded, and origin datepicker data in clone has to be removed
            $(inputSelectorToCheck).removeClass('hasDatepicker').removeData('datepicker').unbind();
            // has to be real random the id
            $(inputSelectorToCheck).attr('id',$(inputSelectorToCheck).attr('id')+(new Date).getTime()+Math.random().toString(16).slice(2));
        }
        $(inputSelectorToCheck).datepicker({
            beforeShow: function(input, inst) {

                var $uiDatepickerDiv = $('#ui-datepicker-div');

                $uiDatepickerDiv.addClass('cg_upload_form_container');

                if(cgCenterDivClasses){
                    $uiDatepickerDiv.addClass(cgCenterDivClasses);
                }else{
                    $uiDatepickerDiv.removeClass('cg_center_div_image_edit cg_center_white');
                }

                $uiDatepickerDiv.find('.ui-datepicker-next').attr('title','');

                var $cg_form_div_inputs_container = $(inst.input).parent();// has to be done so jump as minimum as possible, because when append jump in container
                $cg_form_div_inputs_container.addClass('cg_overflow_hidden');

                setTimeout(function (){// set timeout is required to overwrite jquery top
                    $uiDatepickerDiv.css('top',$(inst.input).parent().outerHeight()+'px');
                    $cg_form_div_inputs_container.removeClass('cg_overflow_hidden');// has to be done so jump as minimum as possible
                },10);

                $cg_form_div_inputs_container.append($uiDatepickerDiv); // when append jump in container

            },
            changeMonth: true,
            changeYear: true,
            monthNames: ["01","02","03","04","05","06","07","08","09","10","11","12"],
            monthNamesShort: ["01","02","03","04","05","06","07","08","09","10","11","12"],
            yearRange: "-100:+100"
        });
        if(inputSelector && !isFromBulkUploadNewImageAdded){// then is for user gallery
            var cgDateFormat =  $(inputSelectorToCheck).attr('data-cg-date-format').toLowerCase().replace('yyyy','yy');
            $( inputSelectorToCheck ).datepicker("option", "dateFormat", cgDateFormat);
            $( inputSelectorToCheck ).val(valueToSet);// value has to be set again after format is set!
        }else{// then is for upload forms
            if(isFromBulkUploadNewImageAdded && inputSelectorToCheck){
                var cgDateFormat =  $(inputSelectorToCheck).closest('.cg_form_div').find('.cg_date_format').val().toLowerCase().replace('yyyy','yy');
                $( inputSelectorToCheck ).datepicker("option", "dateFormat", cgDateFormat);
             }else{
                $(inputSelectorToCheck).each(function () {
                    var cgDateFormat =  $(this).closest('.cg_form_div').find('.cg_date_format').val().toLowerCase().replace('yyyy','yy');
                    // have to be done in extra row here
                    $( this ).datepicker("option", "dateFormat", cgDateFormat);
                });
            }
        }
    };
cgJsClass.gallery.upload.functions.ondragover =  function (e){
    //    console.log(e);
     //   console.log('ondragover');
        // optionally
/*        if(cgJsClass.gallery.vars.isInternetExplorer){
            e.preventDefault();
            return;
        }*/
    };
cgJsClass.gallery.upload.functions.ondrop =  function (e){
        console.log(e);
        console.log('ondrop');
        // optionally
/*        if(cgJsClass.gallery.vars.isInternetExplorer){
            e.preventDefault();
            return;
        }*/
    };
cgJsClass.gallery.upload.functions.minimizeUploadForm =  function($mainCGdivUploadForm){

        cgJsClass.gallery.function.general.tools.replaceStateOnCloseOrMinimize();

        //$mainCGdivUploadForm.find('.cg-lds-dual-ring-div-gallery-hide').addClass('cg_hide');
        $mainCGdivUploadForm.addClass('cg_upload_in_progress').removeClass('cg_disabled');

        // for better look. Otherwise loader appears from right with latency.
        // transition takes 200(0.2s) miliseconds!
        // looks with timeout of 50 best in the moment
        /*        setTimeout(function () {
                    $mainCGdivUploadForm.find('.cg-lds-dual-ring-div-gallery-hide').removeClass('cg_hide');
                },150);*/

        cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');

        //   cgJsClass.gallery.views.fullscreen.goBackToFullscreen();

    }
cgJsClass.gallery.upload.functions.addCloseUploadFrameOnBodyClick =  function($){


    }
cgJsClass.gallery.upload.functions.close =  function(gid,isFromHashChange){

    if(location.href.indexOf('#!gallery') > -1 && cgJsClass.gallery.vars.fullwindow && isFromHashChange){
        // do nothing
    }else{
        cgJsClass.gallery.function.general.tools.replaceStateOnCloseOrMinimize();
    }

    cgJsClass.gallery.function.general.tools.backdropHide();

    if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_upload_in_progress')){
        cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
        cgJsClass.gallery.vars.dom.body.removeClass('cg_upload_modal_opened');

        var mainCGdivUploadForm = jQuery('#mainCGdivUploadForm'+gid);
        mainCGdivUploadForm.addClass('cg_hide').prependTo('#cgGalleryViewSortControl'+gid);

        cgJsClass.gallery.vars.openedUploadFormGalleryId = null;
        //   cgJsClass.gallery.views.fullscreen.goBackToFullscreen();
    }

}
cgJsClass.gallery.upload.functions.resizeAllForms =  function (){

        jQuery('.mainCGdivUploadFormAjax.mainCGdivUploadForm:not(.mainCGdivUploadFormOnly):visible').each(function () {
            var $element = jQuery(this);
            cgJsClass.gallery.upload.functions.resize($element);
            cgJsClass.gallery.upload.functions.resizeVertical($element);
        });

};
cgJsClass.gallery.upload.functions.resize =  function ($mainCGdivUploadForm){

    if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormOnly')){
        return;
    }

    // Berechnung Abstand horizontal
    var windowWidth = jQuery(window).width();

    if(windowWidth <= 600){
        var widthUploadForm = windowWidth-50;
        $mainCGdivUploadForm.css({
            'left':-2+'px'
        });
    }else{
        var widthUploadForm = windowWidth/100*75;
        if(windowWidth <= 600){
            widthUploadForm = 600;
        }
        if(windowWidth > 1000){
            var widthUploadForm = windowWidth/100*50;
        }
        if(windowWidth > 1200){
            var widthUploadForm = windowWidth/100*40;
        }
        var left = (windowWidth-widthUploadForm)/2-30;

        if(cgJsClass.gallery.vars.isMobile && left < 1){
            left = -2;// so border is not visible on the left side
        }

        $mainCGdivUploadForm.css('left',left+'px');

    }


    $mainCGdivUploadForm.width(widthUploadForm);

};
cgJsClass.gallery.upload.functions.resizeVertical =  function ($mainCGdivUploadForm){

    if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormOnly')){
        return;
    }

    // Berechnung Abstand vertical
    var windowHeight = jQuery(window).height();
    var mainCGdivUploadFormHeight = $mainCGdivUploadForm.addClass('cg_hidden').removeClass('cg_hide').height();
    if(mainCGdivUploadFormHeight < windowHeight){
        var distanceTop = (windowHeight-mainCGdivUploadFormHeight)/2-10;
        //$mainCGdivUploadForm.css('top',distanceTop+'px');
    }
    $mainCGdivUploadForm.removeClass('cg_hidden');

    $mainCGdivUploadForm.css('height','unset');
    $mainCGdivUploadForm.removeClass('cg_is_mobile_upload_form');

    if(cgJsClass.gallery.vars.isMobile){
        //$mainCGdivUploadForm.css('height',screen.height+4);// +4 px because of -2px for top of border and bottom border also not visible, this why +4px
        $mainCGdivUploadForm.css('height','100%');// since 22.10.2022 height is 100% seems to be better
        $mainCGdivUploadForm.addClass('cg_is_mobile_upload_form');
    }else{
        $mainCGdivUploadForm.css('height','unset');
        $mainCGdivUploadForm.removeClass('cg_is_mobile_upload_form');
    }

};
cgJsClass.gallery.upload.functions.failFunction =  function ($,gid,uploadFormHeight,message) {

        cgJsClass.gallery.vars.dom.body.removeClass('cg_upload_in_progress');

        var $mainCGdivUploadForm = $('#mainCGdivUploadForm'+gid);

        $mainCGdivUploadForm.removeClass('cg_disabled').css('height','unset').find('.cg-lds-dual-ring-div-gallery-hide').addClass('cg_hide');

        var $mainCGdivUploadFormContainer = $('#mainCGdivUploadFormContainer'+gid);
        $mainCGdivUploadFormContainer.addClass('cg_hide');
        $mainCGdivUploadFormContainer.find('.cg_input_image_upload_id_in_gallery, .cg_input_text_class, .cg_textarea_class, .cg_input_url_class').val('');
        $mainCGdivUploadFormContainer.find('input[type="checkbox"]').prop('checked',false);
        $mainCGdivUploadFormContainer.find('option:selected').prop('selected',false);

        var $mainCGdivUploadFormResultFailed = $('#mainCGdivUploadFormResultFailed'+gid);

        if(message){
            $mainCGdivUploadFormResultFailed.html('<p>'+message+'</p>');
        }else{
            $mainCGdivUploadFormResultFailed.html('<p>In gallery image upload failed. Please contact administrator.</p>');
        }

        $mainCGdivUploadFormResultFailed.removeClass('cg_hide');

        cgJsClass.gallery.upload.functions.resizeVertical($mainCGdivUploadForm);

    };
cgJsClass.gallery.upload.functions.slowPercentageUpFunction =  function (gid) {
        if(cgJsClass.gallery.upload.vars.slowPercentageUpStart>=99){
            cgJsClass.gallery.upload.vars.slowPercentageUpStart = 99;
        }
        jQuery('#mainCGdivUploadProgress'+gid).removeClass('cg_hide').text(cgJsClass.gallery.upload.vars.slowPercentageUpStart +'%');
        if(cgJsClass.gallery.upload.vars.slowPercentageUpStart<99){
            cgJsClass.gallery.upload.vars.slowPercentageUpStart = cgJsClass.gallery.upload.vars.slowPercentageUpStart+1;
        }
};
cgJsClass.gallery.upload.functions.hideShowDragAndDropAndMakeSortableAdditionalFileContainers =  function($cg_form_div_image_step){
    if($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length>=2){
        cgJsClass.gallery.upload.functions.sortableAdditionalFiles($cg_form_div_image_step.find('.cg_form_div_image_upload'));
        $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real .cg_form_div_image_position').removeClass('cg_hide');
        $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real .cg_form_div_image_drag').removeClass('cg_hide');
    }else{
        $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real .cg_form_div_image_position').addClass('cg_hide');
        $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real .cg_form_div_image_drag').addClass('cg_hide');
    }
}
cgJsClass.gallery.upload.functions.hideShowAdditionalFileContainerAdd =  function($cg_form_div_image_step){
    if($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length && ((parseInt($cg_form_div_image_step.attr('data-cg-additional-files-count'))+(1))>$cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length)){
        $cg_form_div_image_step.find('.cg_form_div_additional_file_container_add').removeClass('cg_hide');
    }else{
        $cg_form_div_image_step.find('.cg_form_div_additional_file_container_add').addClass('cg_hide');
    }
    // this condition has to be done extra
    if($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length==0){
        $cg_form_div_image_step.find('.cg_form_div_image_upload > .cg_input_image_upload_label').removeClass('cg_hide');
    }else{
        $cg_form_div_image_step.find('.cg_form_div_image_upload > .cg_input_image_upload_label').addClass('cg_hide');
    }
}
cgJsClass.gallery.upload.functions.checkImageUploadAdded =  function($cg_form_div_image_step){
    if($cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').length==0){
        $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');
    }else{
        $cg_form_div_image_step.find('.cg_form_div_image_upload').addClass('cg_form_div_image_upload_added');
        $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real .cg_input_error').each(function (){
            if(!jQuery(this).hasClass('cg_hide')){$cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');return false;}
        });
    }
}
cgJsClass.gallery.upload.functions.preventDefault =  function(e,gid,$cg_form_div_image_step,submit,additionalFilesOrder){
        //console.trace();
        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default = 1;
        e.preventDefault();
        cgJsData[gid].vars.upload.validationResult = false;

        if(cgJsData[gid].vars.mainCGdivUploadForm.hasClass('mainCGdivUploadFormAdditionalFiles')){
            if($cg_form_div_image_step){// then must be pic validation error
                cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray.push($cg_form_div_image_step.attr('data-cg-clone-index'));
                var $cg_form_div_additional_file_container = $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real[data-cg-additional-files-order="'+additionalFilesOrder+'"]');
                $cg_form_div_additional_file_container.find('.cg_form_div_image_remove').removeClass('cg_hide');
                if($cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added')){
                    $cg_form_div_additional_file_container.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');// will be used for orientation when submit
                }
                $cg_form_div_image_step.find('.cg_input_image_upload_input').val('');
                delete cgJsData[gid].vars.upload.fileAdditionalFiles[additionalFilesOrder];
                cgJsClass.gallery.upload.functions.hideShowAdditionalFileContainerAdd($cg_form_div_image_step);
                cgJsClass.gallery.upload.functions.hideShowDragAndDropAndMakeSortableAdditionalFileContainers($cg_form_div_image_step);
                cgJsClass.gallery.upload.functions.checkImageUploadAdded($cg_form_div_image_step);
            }
        }else{
            if($cg_form_div_image_step){// then must be pic validation error
                cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray.push($cg_form_div_image_step.attr('data-cg-clone-index'));
                $cg_form_div_image_step.find('.cg_form_div_image_remove').removeClass('cg_hide');
                if($cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added')){
                    $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');// will be used for orientation when submit
                    cgJsData[gid].vars.upload.all_files_length--;
                }
                $cg_form_div_image_step.find('.cg_input_image_upload_input').val('');
                delete cgJsData[gid].vars.upload.files[$cg_form_div_image_step.attr('data-cg-files-index')];
            }
        }
        if(submit){
            cgJsData[gid].vars.mainCGdivUploadForm.find('.cg_input_error:not(.cg_hide)').first().parent().get(0).scrollIntoView();
        }
    };
cgJsClass.gallery.upload.functions.sortAdditionalFiles =  function ($cg_form_div_image_step,gid) {
    var newOrderedData = {};
    var filesIndex = $cg_form_div_image_step.attr('data-cg-files-index');
    $cg_form_div_image_step.find('.cg_form_div_additional_file_container_real').each(function (index){
        if(cgJsData[gid].vars.upload.fileAdditionalFiles[filesIndex][jQuery(this).attr('data-cg-additional-files-order')]){
            newOrderedData[(index+1)] = cgJsData[gid].vars.upload.fileAdditionalFiles[filesIndex][jQuery(this).attr('data-cg-additional-files-order')];
        }
        jQuery(this).attr('data-cg-additional-files-order',(index+1));
        jQuery(this).find('.cg_form_div_image_position').text((index+1));
    });
    cgJsData[gid].vars.upload.fileAdditionalFiles[filesIndex] = newOrderedData;
}
cgJsClass.gallery.upload.functions.sortableAdditionalFiles =  function ($cg_form_div_image_upload) {
    $cg_form_div_image_upload.sortable({
        items: ".cg_form_div_additional_file_container_real:not(.cg_form_div_additional_file_container_add)",
        handle: ".cg_form_div_image_drag",
        cursor: "move",
        placeholder: "ui-state-highlight",
        start: function (event, ui) {
            var $element = jQuery(ui.item);
            $element.closest('.cg_form_div_image_upload').find('.ui-state-highlight').addClass($element.get(0).classList.value).html($element.html());
        },
        change: function (event, ui) {
            //console.log('change');
        },
        stop: function (event, ui) {
            var $element = jQuery(ui.item);
            var $cg_form_div_image_step = $element.closest('.cg_form_div_image_step');
            var gid = $cg_form_div_image_step.attr('data-cg-gid');
            setTimeout(function () {
                cgJsClass.gallery.upload.functions.sortAdditionalFiles($cg_form_div_image_step,gid);
            },10);
        }
    });
    $cg_form_div_image_upload.disableSelection();
};
cgJsClass.gallery.upload.functions.setNewUploadedUserFilesAmountToAllGalleriesWithSameGidRealOnPage =  function ($,gid,gidReal) {
        cgJsClass.gallery.vars.$cgRealIds.each(function () {
            var oneOfGalleryIdsOnPage = $(this).val();
            var gidAsStringForSure = ''+oneOfGalleryIdsOnPage;
            if(gidAsStringForSure.indexOf(''+gidReal)==0 && gid!=gidAsStringForSure){
                if(cgJsData[oneOfGalleryIdsOnPage].vars.upload){
                    cgJsData[oneOfGalleryIdsOnPage].vars.upload.UploadedUserFilesAmount = cgJsData[gid].vars.upload.UploadedUserFilesAmount;
                }
            }
        });
    };
cgJsClass.gallery.upload.functions.getIsShowTotalAmountOfUserImagesMessage = function (gid) {

        var isShowTotalAmountOfUserImagesMessage = false;

        // here this condition is done with equal in another processing steps without equal
        if(cgJsData[gid].vars.upload.all_files_length>=BulkUploadQuantity){
            isShowBulkUploadMessage = true;
            if(cgJsData[gid].options.pro.RegUserUploadOnly>=1 && cgJsData[gid].options.pro.RegUserMaxUpload>=1){
                isShowTotalAmountOfUserImagesMessage = true;
            }
        }
        if(cgJsData[gid].options.pro.RegUserUploadOnly>=1 && cgJsData[gid].options.pro.RegUserMaxUpload>=1){
            var filesCountUser = parseInt(cgJsData[gid].vars.upload.UploadedUserFilesAmount);
            // var filesCountUser = 3;
            if (filesCountUser+cgJsData[gid].vars.upload.all_files_length >= cgJsData[gid].options.pro.RegUserMaxUpload) {
                isShowTotalAmountOfUserImagesMessage = true;
            }
        }

        return isShowTotalAmountOfUserImagesMessage;
    };

function cg_progress(e){

    try{

        if(e.lengthComputable){

            var gid = cgJsClass.gallery.upload.vars.activeGalleryId;
            var max = e.total;
            var current = e.loaded;

            var percentage = (current * 100)/max;

            //     if(percentage<=80){
            //         var percentageToShow = percentage+10;
            //     if(percentage>90){
            //          percentage = 90;
            //       jQuery('#mainCGdivUploadProgress'+gid).removeClass('cg_hide').text(percentage+'%');
            //   }
            //  if(percentage>=100){
            //         var percentageToShow = percentage-10;
            //     cgJsClass.gallery.upload.activeGalleryId = 0;
            //     jQuery('#mainCGdivUploadProgress'+gid).removeClass('cg_hide').text('99%');

            //  }else{
            //percentage = Math.round(percentage * 100) / 100;
            if(percentage<=90){
                percentage = Math.floor(percentage);
                jQuery('#mainCGdivUploadProgress'+gid).removeClass('cg_hide').text(percentage+'%');
            }else{
                if(!cgJsClass.gallery.upload.vars.slowPercentageUpStartInitiated){
                    cgJsClass.gallery.upload.vars.slowPercentageUpStartInitiated = true;
                    cgJsClass.gallery.upload.vars.slowPercentageUpStart = 90;
                    cgJsClass.gallery.upload.vars.slowPercentageUpInterval = setInterval(function () {
                        cgJsClass.gallery.upload.functions.slowPercentageUpFunction(gid);
                    },3000);
                }
            }

            //   }

        }

    }catch(error){


    }

}