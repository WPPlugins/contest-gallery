cgJsClass.gallery.upload.events.ondragover = function (e) {
    //console.log(' eventlistener dragover');
    //console.log(e.target);
    console.log('dragover');
    var $element = jQuery(e.target);
    console.log($element);
    var gid = $element.attr('data-cg-gid');
    console.log(gid);
    if(cgJsData[gid].vars.upload.fileAdditionalFiles && cgJsData[gid].vars.upload.fileAdditionalFiles[0] && Object.keys(cgJsData[gid].vars.upload.fileAdditionalFiles[0]).length){
        return;
    }
    jQuery(e.target).closest('.cg_form_div_image_upload').addClass('cg_form_div_image_upload_ondragover');
    e.preventDefault();
}
cgJsClass.gallery.upload.events.ondragleave = function (e) {
    //console.log(' eventlistener dragend');
    jQuery(e.target).addClass('cg_form_div_image_upload_ondragover');
    jQuery(e.target).closest('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_ondragover');
    e.preventDefault();
}
cgJsClass.gallery.upload.events.ondrop = function (e) {
    debugger
    jQuery(e.target).addClass('cg_form_div_image_upload_ondragover');
    jQuery(e.target).closest('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_ondragover');
    //console.log(' eventlistener drop');
}
cgJsClass.gallery.upload.events.init = function ($) {
    /*
        window.addEventListener('dragover',function (e){
          console.log('window eventlistener dragover');
          e.preventDefault();
        },false);

        window.addEventListener('ondragend',function (e){
          console.log('window eventlistener dragend');
          e.preventDefault();
        },false);*/

    /*window.addEventListener('drop',function (e){
        console.log('window eventlistener ondrop');
    //    e.preventDefault();
    },false);*/

    $(document).on('keydown','.cg_input_date_class',function(e) {

        e.preventDefault();

        if(e.which==46 || e.which==8){// back, delete
            this.value = '';
        }

    });

    cgJsClass.gallery.upload.functions.initInputDate($);

    $( "#ui-datepicker-div" ).hide();

    $(document).on('click','.cg-gallery-upload',function () {

        var gid = $(this).attr('data-cg-gid');

        cgJsClass.gallery.vars.openedUploadFormGalleryId = gid;

        //    if(cgJsClass.gallery.vars.isHashAlreadyCreatedOneTimeForThisPage){
        //      cgJsClass.gallery.function.general.tools.replaceStateOnCloseOrMinimize('#cgUploadFormOpened');
        // }else{
        cgJsClass.gallery.vars.isHashJustChangedNewLogic = true;
        window.location.hash = '#cgUploadFormOpened';
        //   }
        if(cgJsClass.gallery.vars.dom.body.hasClass('cg_upload_in_progress')){
            $('.mainCGdivUploadFormAjax#mainCGdivUploadForm'+cgJsClass.gallery.vars.openedUploadFormGalleryId).removeClass('cg_upload_in_progress');
            cgJsClass.gallery.vars.dom.html.addClass('cg_no_scroll');
            return;
        }

        cgJsClass.gallery.vars.dom.html.addClass('cg_no_scroll');
        cgJsClass.gallery.vars.dom.body.addClass('cg_upload_modal_opened');

        var $mainCGdivUploadForm = $('.mainCGdivUploadFormAjax#mainCGdivUploadForm'+gid);
        cgJsData[gid].vars.mainCGdivUploadForm = $mainCGdivUploadForm;

        if(cgJsData[gid].options.visual.BorderRadius){
            cgJsData[gid].vars.mainCGdivUploadForm.addClass('cg_border_radius_controls_and_containers');
        }

        var $mainCGdivHelperParent = $('#mainCGdivHelperParent'+gid);

        if($mainCGdivHelperParent.hasClass('cg_fe_controls_style_white')){
            cgJsData[gid].vars.mainCGdivUploadForm.addClass('cg_fe_controls_style_white');
        }else{
            cgJsData[gid].vars.mainCGdivUploadForm.removeClass('cg_fe_controls_style_white');
        }

        if(cgJsData[gid].options.visual.BorderRadius){
            cgJsData[gid].vars.mainCGdivUploadForm.addClass('cg_border_radius_controls_and_containers');
        }

        $mainCGdivUploadForm.find('#mainCGdivUploadFormLdsDualRing'+gid).addClass('cg_hide');
        $mainCGdivUploadForm.find('.cg-refresh-upload-form').addClass('cg_hide');

        $mainCGdivUploadForm.find('#mainCGdivUploadFormResult'+gid).addClass('cg_hide');
        $mainCGdivUploadForm.find('#mainCGdivUploadFormResultFailed'+gid).addClass('cg_hide');

        $mainCGdivUploadForm.find('#mainCGdivUploadFormContainer'+gid).removeClass('cg_hide');
        $mainCGdivUploadForm.find('#mainCGdivUploadForm'+gid+' .cg_form_div').removeClass('cg_form_div_error');
        $mainCGdivUploadForm.find('#mainCGdivUploadForm'+gid+' .cg_input_error').addClass('cg_hide').empty();

        //$mainCGdivUploadForm.find('#mainCGdivUploadFormContainer'+gid+' .cg_form_div_image_upload_preview').addClass('cg_hide');
        $mainCGdivUploadForm.find('#mainCGdivUploadFormContainer'+gid+' .cg_input_image_upload_id_in_gallery').val('');
        $mainCGdivUploadForm.find('#mainCGdivUploadFormContainer'+gid+' .cg_input_date_class').val('');

        if(cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened){
            var $cgCenterImageFullWindowConfiguration = $('#cgCenterImageFullWindowConfiguration'+gid);
            $cgCenterImageFullWindowConfiguration.click();
        }

        cgJsClass.gallery.vars.openedUploadFormGalleryId = gid;

        $mainCGdivUploadForm.css('height','unset');
        $mainCGdivUploadForm.removeClass('cg_is_mobile_upload_form');

        if(cgJsClass.gallery.vars.isMobile){
            //$mainCGdivUploadForm.css('height',jQuery(window).height());
            $mainCGdivUploadForm.css('height','100%');// since 22.10.2022 height is 100% seems to be better
            $mainCGdivUploadForm.addClass('cg_is_mobile_upload_form');
        }

        cgJsClass.gallery.upload.functions.resize($mainCGdivUploadForm);

        cgJsClass.gallery.function.general.tools.backdropShow();

        // cg_invisible invisible für height berechnung
        if(cgJsClass.gallery.vars.fullwindow || cgJsClass.gallery.vars.fullscreen){
            $mainCGdivUploadForm.appendTo('#mainCGdivHelperParent'+gid).removeClass('cg_hide').addClass('cg_invisible');
        }else{
            $mainCGdivUploadForm.appendTo('body').removeClass('cg_hide').addClass('cg_invisible');
        }

        cgJsClass.gallery.upload.functions.resizeVertical($mainCGdivUploadForm);

        if(cgJsClass.gallery.vars.fullwindow || cgJsClass.gallery.vars.fullscreen){
            $mainCGdivUploadForm.appendTo('#mainCGdivHelperParent'+gid).removeClass('cg_invisible');
        }else{
            $mainCGdivUploadForm.appendTo('body').removeClass('cg_invisible');
        }

        cgJsClass.gallery.upload.functions.addCloseUploadFrameOnBodyClick($);

        if(cgJsData[gid].options.pro.RegUserUploadOnly==2 && cgJsData[gid].options.pro.RegUserMaxUpload>=1){

            // since 19.1.4 will be set via PHP if not exists
/*            var cookieName = 'contest-gal1ery-'+gid+'-upload';
            var cookieValue = cgJsClass.gallery.dynamicOptions.getCookie(cookieName);

            if(!cookieValue){
                if(cgJsData[gid].vars.upload.CookieId){
                    cgJsClass.gallery.dynamicOptions.setCookie(gid,cgJsData[gid].vars.upload.CookieId);
                }
            }*/
            var cookieName = 'contest-gal1ery-'+gid+'-upload';
            var cookieValue = cgJsClass.gallery.dynamicOptions.getCookie(cookieName);

            if(!cookieValue && cgJsData[gid].options.pro.UploadRequiresCookieMessage){
                cgJsClass.gallery.function.message.show(cgJsData[gid].options.pro.UploadRequiresCookieMessage);
            }

        }

    });

    $(document).on('click','.cg-close-upload-form',function () {

        var gid = $(this).attr('data-cg-gid');

        cgJsClass.gallery.upload.functions.close(gid);

    });

    $(document).on('click','.mainCGdivUploadFormAjax .cg-refresh-upload-form',function () {
        $('#mainCGdivHelperParent'+cgJsClass.gallery.vars.openedUploadFormGalleryId).find('.cg-gallery-upload').click();
    });

    $(document).on('click','.mainCGdivUploadFormOnly .cg-refresh-upload-form',function () {
        var $mainCGdivUploadForm = $(this).closest('.mainCGdivUploadForm');
        $mainCGdivUploadForm.find('.cgGalleryUploadFormTextBefore').addClass('cg_hide');
        $mainCGdivUploadForm.find('.mainCGdivUploadFormResultFailed').addClass('cg_hide');
        $mainCGdivUploadForm.find('.cg-refresh-upload-form').addClass('cg_hide');
        $mainCGdivUploadForm.find('.mainCGdivUploadFormContainer').removeClass('cg_hide');
        var $mainCGdivUploadFormContainer = $mainCGdivUploadForm.find('.mainCGdivUploadFormContainer');
        // clean fields
        $mainCGdivUploadFormContainer.find('.cg_input_image_upload_id_in_gallery, .cg_input_text_class, .cg_textarea_class, .cg_input_url_class').val('');
        $mainCGdivUploadFormContainer.find('input[type="checkbox"]').prop('checked',false);
        $mainCGdivUploadFormContainer.find('option:selected').prop('selected',false);
    });

    $(document).on('click','.mainCGdivUploadFormAjax.mainCGdivUploadForm.cg_upload_in_progress',function (e) {

        e.preventDefault();

        if($(this).hasClass('cg_upload_in_progress')){
            $(this).removeClass('cg_upload_in_progress');
            cgJsClass.gallery.vars.dom.html.addClass('cg_no_scroll');
            if(location.hash.indexOf('#cgUploadFormOpened')===-1){
                cgJsClass.gallery.vars.isHashJustChangedNewLogic = true;
                window.location.hash = '#cgUploadFormOpened';
            }
        }

    });

    $(document).on('click','.cg-minimize-upload-form',function (e) {

        e.preventDefault();

        var $mainCGdivUploadForm = $(this).closest('.mainCGdivUploadFormAjax.mainCGdivUploadForm');

        cgJsClass.gallery.upload.functions.minimizeUploadForm($mainCGdivUploadForm);

    });

    cgJsClass.gallery.upload.validation.init($);

    // set that is in fullscreen to put back in full screen later
    $(document).on('click','input[type="file"].cg_input_image_upload_id_in_gallery',function () {

        setTimeout(function () {
            if(cgJsClass.gallery.vars.lastFullscreen){// set that is in fullscreen to put back in full screen later
                cgJsClass.gallery.vars.fullscreen = cgJsClass.gallery.vars.lastFullscreen;
                cgJsClass.gallery.vars.dom.body.addClass('cg_browser_input_button_upload_modal_triggered');
            }
        },100);

    });

    // cgJsClass.gallery.vars.fullscreen will be set in on('click','input[type="file"].cg_input_image_upload_id_in_gallery'
    $(document).on('mousemove','body.cg_browser_input_button_upload_modal_triggered',function () {

        cgJsClass.gallery.views.fullscreen.fullScreenBodyCheck($(this));

    });

    // $('body.cg_upload_modal_opened').on('mousedown',function (e) {
    $(document).on('mousedown','body.cg_upload_modal_opened',function (e) {

        var $eTarget = $(e.target);

        if(!$(this).hasClass('cg_upload_modal_opened')){// important. might react even if cg_upload_modal_opened does not appear anymore in dom
            return;
        }

        var isOnUploadFormClicked = false;

        if($eTarget.hasClass('.mainCGdivUploadFormAjax.mainCGdivUploadForm') || $eTarget.closest('.mainCGdivUploadForm').length || $eTarget.hasClass('.ui-datepicker.cg_upload_form_container') || $eTarget.closest('.ui-datepicker.cg_upload_form_container').length){
            isOnUploadFormClicked = true;
        }

        if($(this).hasClass('cg_upload_in_progress') && !cgJsData[cgJsClass.gallery.vars.openedUploadFormGalleryId].vars.mainCGdivUploadForm.hasClass('cg_upload_in_progress') && !isOnUploadFormClicked){// make appear progress loader at the right
            cgJsClass.gallery.upload.functions.minimizeUploadForm(cgJsData[cgJsClass.gallery.vars.openedUploadFormGalleryId].vars.mainCGdivUploadForm);
            cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
            return;
        }

        if($(this).hasClass('cg_upload_in_progress')){
            return;
        }

        if($(this).hasClass('cg_uncloseable')){
            return;
        }

        if(isOnUploadFormClicked){
            return;
        }else{
            cgJsClass.gallery.upload.functions.close(cgJsClass.gallery.vars.openedUploadFormGalleryId);
        }

    });

    $(document).on('click', '.mainCGdivUploadFormAjax .cg_users_upload_submit', function(e){

        e.preventDefault();

        var gid = $(this).attr('data-cg-gid');

        cgJsData[gid].vars.upload.validationResult = true;

        var $submitButton = $(this);

        if($submitButton.hasClass('cg_form_submit_bulk_upload')){
            var $cg_form_div_image_steps = $(this).closest('.mainCGdivUploadFormAjax').find('.cg_form_div_image_step_single_image_cloned');
        }else{
            var $cg_form_div_image_steps = $(this).closest('.mainCGdivUploadFormAjax').find('.cg_form_div_image_step');
        }

        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default = 0;
        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_resolution= 0;
        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default_file_not_loaded=0;

        $cg_form_div_image_steps.each(function (index){
            cgJsClass.gallery.upload.validation.cgCheckFieldsInGalleryForm($,e,$submitButton,true,$(this),index+1,$cg_form_div_image_steps.length);
        });

    });

    $(document).on('input change', '.mainCGdivUploadFormAjax .cg_upload_form_field_in_gallery', function(e){

        var gid = $(this).attr('data-cg-gid');

        cgJsData[gid].vars.upload.validationResult = true;
        var $field = $(this);

        var elementVal = $field.val();

        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default = 0;

        if($field.closest('form').hasClass('cg_form_validated')){
            cgJsClass.gallery.upload.validation.cgCheckFieldsInGalleryForm($,e,$field,false,$(this).closest('.cg_form_div_image_step'));
        }

    });

    $(document).on('click', '.cg_form_div_image_remove', function (e) {
        var gid = $(this).attr('data-cg-gid');
        cgJsClass.gallery.upload.functions.cgImageRemove($,$(this),$(this).closest('.mainCGdivUploadForm'),$(this).closest('.cg_form_div_image_step'),gid);
    });

}
