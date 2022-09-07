cgJsClass.gallery.function.message.init = function (){

    cgJsClass.gallery.function.message.clickConfirm();
    cgJsClass.gallery.function.message.clickClose();

};
cgJsClass.gallery.function.message.show = function (message,isShowConfirm,functionToProcess,processArguments,$clickedButton,isJustAddLoadingClass, isFromUploadOrRegistryForm, isHideCgMessagesClose){

  //  if(cgJsClass.gallery.vars.fullwindow){
   //     var $cgMessagesContainer = jQuery('#mainCGdiv'+cgJsClass.gallery.vars.fullwindow).find('#cgMessagesContainer');
  //      $cgMessagesContainer.addClass('cg_hide');
    //}else{
    var $cgMessagesContainer = cgJsClass.gallery.vars.cgMessagesContainer;
    $cgMessagesContainer.removeClass('cg-lds-dual-ring-star-loading');// remove this class generally
    $cgMessagesContainer.find('#cgMessagesClose').removeClass('cg_hide');// remove this class generally

    // }

    if(isFromUploadOrRegistryForm){
        if(jQuery('#cgBorderRadiusForUploadFormFromGallerySettings').val()==1){
            $cgMessagesContainer.addClass('cg_border_radius_controls_and_containers');
        }
        $cgMessagesContainer.addClass(jQuery('#cgFeControlsStyleForUploadFormFromGallerySettings').val());
    }

    var $cgMessagesContent = $cgMessagesContainer.find('#cgMessagesContent');
    $cgMessagesContainer.css('height','unset');

    if(isJustAddLoadingClass){
        cgJsClass.gallery.function.message.resize();

        cgJsClass.gallery.function.general.tools.backdropShow();

        cgJsClass.gallery.function.message.containerDisplay($cgMessagesContainer);

        $cgMessagesContainer.removeClass('cg_confirm');
        $cgMessagesContainer.find('#cgMessagesClose').addClass('cg_hide');
        $cgMessagesContainer.find('#cgMessagesContent').empty();
        $cgMessagesContainer.find('#cgMessagesConfirm').remove();
        $cgMessagesContainer.addClass('cg-lds-dual-ring-star-loading');

        return $cgMessagesContainer;
    }

    if(isShowConfirm){
        $cgMessagesContainer.find('#cgMessagesContent').css({
            'display': 'table-cell',// required to position center user asking message
            'padding-top': '15px'
        });
    }else{
        $cgMessagesContainer.find('#cgMessagesContent').css({
            'display': 'block',// required to position center user asking message
            'padding-top': '7px'
        });
    }

    // values will be reseted this way
    if(cgJsClass.gallery.user.isEventinProcess){
        $cgMessagesContainer.find('.cg-lds-dual-ring-div-gallery-hide').remove();
        $cgMessagesContainer.removeClass('cg_confirm');
        $cgMessagesContainer.find('#cgMessagesClose, #cgMessagesContent').removeClass('cg_hide');
        $cgMessagesContent.html(message);
        cgJsClass.gallery.user.isEventinProcess = false;
        return;
    }else{
        $cgMessagesContainer.find('#cgMessagesContent').removeAttr('style');// set to normal becaus user question maybe changed it
    }

    jQuery('body').addClass('cg_message_opened');

    if(message=="" || message==0 || message==null){
        message='';
    }

    cgJsClass.gallery.function.message.resize();

    $cgMessagesContainer.find('#cgMessagesConfirm').remove();
    $cgMessagesContent.html(message);

    if(isShowConfirm){
        $cgMessagesContainer.addClass('cg_confirm');
        if($cgMessagesContainer.find('#cgMessagesConfirm').length){
            $cgMessagesContainer.find('#cgMessagesConfirm').remove();
        }
        $cgMessagesContainer.append('<span id="cgMessagesConfirm">' +
                '<span class="cg_messages_confirm_answer cg_messages_confirm_answer_yes" data-cg-gid="'+$clickedButton.attr('data-cg-gid')+'" data-cg-image-id="'+$clickedButton.attr('data-cg-image-id')+'" data-function-to-process="'+functionToProcess+'">'+cgJsClass.gallery.language[$clickedButton.attr('data-cg-gid')].Yes+'</span>' +
                '<span class="cg_messages_confirm_answer cg_messages_confirm_answer_no">'+cgJsClass.gallery.language[$clickedButton.attr('data-cg-gid')].No+'</span></span>');
        //$cgMessagesContainer.find('.cg_messages_confirm_answer_yes').data('processArguments',processArguments);
        $clickedButton.closest('.cg_show').addClass('cg_opacity_0_3');
    }

    /*    if(cgJsClass.gallery.vars.fullwindow){
            $cgMessagesContainer.removeClass('cg_hide');
        }*/

    cgJsClass.gallery.vars.messageContainerShown=true;

    // IMPORTANT! can be initiated again and again because bodyclick listener will be removed after close
    cgJsClass.gallery.function.message.addCloseMessageFrameOnBodyClick();

    cgJsClass.gallery.function.general.tools.backdropShow();

    if(isHideCgMessagesClose){
        $cgMessagesContainer.find('#cgMessagesClose').addClass('cg_hide');
    }

    cgJsClass.gallery.function.message.containerDisplay($cgMessagesContainer);



};
cgJsClass.gallery.function.message.containerDisplay = function ($cgMessagesContainer){

    if (cgJsClass.gallery.vars.fullscreen) {
        cgJsData[cgJsClass.gallery.vars.fullscreen].vars.mainCGdiv.prepend($cgMessagesContainer);
    }else if (cgJsClass.gallery.vars.fullwindow) {
        cgJsData[cgJsClass.gallery.vars.fullwindow].vars.mainCGdiv.prepend($cgMessagesContainer);
    }else{
        cgJsClass.gallery.vars.dom.body.prepend($cgMessagesContainer);
    }

    $cgMessagesContainer.removeClass('cg_messages_container_fade_in');

    cgJsClass.gallery.function.message.setScrollForContainerIfRequired($cgMessagesContainer,true);

    setTimeout(function (){
        $cgMessagesContainer.addClass('cg_messages_container_fade_in');
    },1);

}
cgJsClass.gallery.function.message.showPro = function (message,isShowConfirm,functionToProcess,processArguments,$clickedButton,isJustAddLoadingClass,isShowGoogleSignIn,isWidthFitContent,gid){

    if(isShowGoogleSignIn){
        // because first id will be taken from google
        message = jQuery('#cgGoogleSignInContainerParent').clone().removeClass('cgGoogleSignInContainerParentFirst');
    }else{
        // convert to correct HTMLT if required
        message = jQuery('<textarea />').html(message).text();
    }

  //  if(cgJsClass.gallery.vars.fullwindow){
   //     var $cgMessagesContainer = jQuery('#mainCGdiv'+cgJsClass.gallery.vars.fullwindow).find('#cgMessagesContainer');
  //      $cgMessagesContainer.addClass('cg_hide');
    //}else{
    var $cgMessagesContainer = cgJsClass.gallery.vars.cgMessagesContainerPro;
    cgJsClass.gallery.vars.cgMessagesContainerProIsVisible = true;
   // }

    if(gid){
        $cgMessagesContainer.attr('data-cg-gid',gid);
    }else{
        $cgMessagesContainer.removeAttr('data-cg-gid');
    }

    if(isWidthFitContent){
        $cgMessagesContainer.addClass('cg_width_fit_content_important');
    }else{
        $cgMessagesContainer.removeClass('cg_width_fit_content_important');
    }

    var $cgMessagesContent = $cgMessagesContainer.find('#cgMessagesContent');
    $cgMessagesContainer.css('height','unset');


    if(isJustAddLoadingClass){
        cgJsClass.gallery.function.message.resize(true);
        cgJsClass.gallery.function.general.tools.backdropShow();
        cgJsClass.gallery.function.message.containerDisplay($cgMessagesContainer);
        $cgMessagesContainer.removeClass('cg_confirm');
        $cgMessagesContainer.find('#cgMessagesClose').addClass('cg_hide');
        $cgMessagesContainer.find('#cgMessagesContent').empty();
        $cgMessagesContainer.find('#cgMessagesConfirm').remove();
        $cgMessagesContainer.addClass('cg-lds-dual-ring-star-loading');
        return $cgMessagesContainer;
    }

    if(isShowConfirm){
        $cgMessagesContainer.find('#cgMessagesContent').css({
            'display': 'table-cell',// required to position center user asking message
            'padding-top': '15px'
        });
    }else{
        $cgMessagesContainer.find('#cgMessagesContent').css({
            'display': 'block',// required to position center user asking message
            'padding-top': '7px'
        });
    }

    // values will be reseted this way
    if(cgJsClass.gallery.user.isEventinProcess){
        $cgMessagesContainer.find('.cg-lds-dual-ring-div-gallery-hide').remove();
        $cgMessagesContainer.removeClass('cg_confirm');
        $cgMessagesContainer.find('#cgMessagesClose, #cgMessagesContent').removeClass('cg_hide');
        $cgMessagesContent.html(message);
        cgJsClass.gallery.user.isEventinProcess = false;
        return;
    }else{
        $cgMessagesContainer.find('#cgMessagesContent').removeAttr('style');// set to normal becaus user question maybe changed it
    }

    jQuery('body').addClass('cg_message_opened');

    if(message=="" || message==0 || message==null){
        message='';
    }

    cgJsClass.gallery.function.message.resize(true);

    $cgMessagesContainer.find('#cgMessagesConfirm').remove();
    $cgMessagesContent.html(message);

    if(isShowConfirm){
        $cgMessagesContainer.addClass('cg_confirm');
        if($cgMessagesContainer.find('#cgMessagesConfirm').length){
            $cgMessagesContainer.find('#cgMessagesConfirm').remove();
        }
        $cgMessagesContainer.append('<span id="cgMessagesConfirm">' +
                '<span class="cg_messages_confirm_answer cg_messages_confirm_answer_yes" data-cg-gid="'+$clickedButton.attr('data-cg-gid')+'" data-cg-image-id="'+$clickedButton.attr('data-cg-image-id')+'" data-function-to-process="'+functionToProcess+'">'+cgJsClass.gallery.language[$clickedButton.attr('data-cg-gid')].Yes+'</span>' +
                '<span class="cg_messages_confirm_answer cg_messages_confirm_answer_no">'+cgJsClass.gallery.language[$clickedButton.attr('data-cg-gid')].No+'</span></span>');
        //$cgMessagesContainer.find('.cg_messages_confirm_answer_yes').data('processArguments',processArguments);
        $clickedButton.closest('.cg_show').addClass('cg_opacity_0_3');
    }

    /*    if(cgJsClass.gallery.vars.fullwindow){
            $cgMessagesContainer.removeClass('cg_hide');
        }*/

    cgJsClass.gallery.vars.messageContainerShown=true;

    // IMPORTANT! can be initiated again and again because bodyclick listener will be removed after close
    cgJsClass.gallery.function.message.addCloseMessageFrameOnBodyClick();

    cgJsClass.gallery.function.general.tools.backdropShow();
    cgJsClass.gallery.function.message.containerDisplay($cgMessagesContainer);

};
cgJsClass.gallery.function.message.loaderTemplate = '<div class="cg-lds-dual-ring-div-gallery-hide"><div class="cg-lds-dual-ring-gallery-hide"></div></div>';
cgJsClass.gallery.function.message.clickConfirm = function(){

    jQuery(document).on('click','.cg_messages_container .cg_messages_confirm_answer_yes',function (e) {

        var $element = jQuery(this);
        var functionsArray = $element.attr('data-function-to-process').split('.');

        var fullLiteralFunctionObjectPath = window;

        var fullLiteralFunctionObjectPathFirstFromNameSpaceToDeleteLater;
        functionsArray.forEach(function(functionName){
            fullLiteralFunctionObjectPath = fullLiteralFunctionObjectPath[functionName]
            if(!fullLiteralFunctionObjectPathFirstFromNameSpaceToDeleteLater){
                fullLiteralFunctionObjectPathFirstFromNameSpaceToDeleteLater = functionName;
            }
        });

        fullLiteralFunctionObjectPath.call(null,$element);

        return false;

    });

    jQuery(document).on('click','.cg_messages_container .cg_messages_confirm_answer_no',function (e) {

        cgJsClass.gallery.function.message.close();
        return false;

    });

};
cgJsClass.gallery.function.message.addCloseMessageFrameOnBodyClick = function(){

    jQuery('body.cg_message_opened').on('click',function (e) {
        if(cgJsClass.gallery.user.isEventinProcess){
            return;
        }

        // can return because other events are responsible for this
        if(jQuery(e.target).closest('#cgMessagesContainer').length==1){
            return;
        }

        // can return because other events are responsible for this
        //if(jQuery(e.target).closest('#cgMessagesContainerPro').length==1 || cgJsClass.gallery.vars.cgMessagesContainerProIsVisible){
        if(jQuery(e.target).closest('#cgMessagesContainerPro').length==1){
            return;
        }

        cgJsClass.gallery.function.message.close();

        return false;

    });

};
cgJsClass.gallery.function.message.clickCloseInitieted = false;
cgJsClass.gallery.function.message.clickClose = function (){

    if(!cgJsClass.gallery.function.message.clickCloseInitieted){

        cgJsClass.gallery.function.message.clickCloseInitieted = true;

        jQuery(document).on('click','.cg_messages_container',function(e){
            if(cgJsClass.gallery.user.isEventinProcess){
                return;
            }
            if(jQuery(this).find('.cg_messages_confirm_answer').length>=1){
                return;
            }
            cgJsClass.gallery.function.message.close();
        });

        jQuery(document).on('click','.cg_messages_container',function(e){
            if(cgJsClass.gallery.user.isEventinProcess){
                return;
            }
            cgJsClass.gallery.function.message.close();
        });

        jQuery(document).on('click','#cgMessagesCloseProContainer',function(e){
            cgJsClass.gallery.vars.cgMessagesContainerPro.addClass('cg_hide');
            cgJsClass.gallery.vars.cgMessagesContainerProIsVisible = false;
            cgJsClass.gallery.function.general.tools.backdropHide();

        });

    }

};

jQuery(document).on('click','#cgMessagesClose',function(e){// can be initiated always
    cgJsClass.gallery.function.message.close();
});

cgJsClass.gallery.function.message.close = function (isOnBlurIrrelevant){

    if(!isOnBlurIrrelevant){
        if(cgJsClass.gallery.vars.onBlurCg_messages_container_pro_select_label){
            setTimeout(function (){
                cgJsClass.gallery.vars.onBlurCg_messages_container_pro_select_label = false;
            },500);
            return;
        }
    }else{
        cgJsClass.gallery.vars.onBlurCg_messages_container_pro_select_label = false;// to go sure reset here
    }

    var $cgMessagesContainer = jQuery('.cg_messages_container');
    var $cg_messages_confirm_answer_yes = $cgMessagesContainer.find('.cg_messages_confirm_answer_yes');

    if($cg_messages_confirm_answer_yes.length){
        var imageId = $cg_messages_confirm_answer_yes.attr('data-cg-image-id');
        var gid = $cg_messages_confirm_answer_yes.attr('data-cg-gid');
        jQuery('#mainCGallery'+gid).find('#cg_show'+imageId).removeClass('cg_opacity_0_3');
    }

    $cgMessagesContainer.addClass('cg_hide').removeAttr('style').removeClass('cg_confirm');
    $cgMessagesContainer.find('#cgMessagesContent').empty();
    $cgMessagesContainer.find('#cgMessagesConfirm').remove();
    $cgMessagesContainer.find('.cg-lds-dual-ring-div-gallery-hide').remove();
    $cgMessagesContainer.find('#cgMessagesClose, #cgMessagesContent').removeClass('cg_hide');
    $cgMessagesContainer.find('#cgMessagesContent').removeAttr('style');
    cgJsClass.gallery.vars.messageContainerShown=false;
    cgJsClass.gallery.function.message.removeCloseMessageFrameOnBodyClick();

    // check might be required if only upload shortcode is added
    if(cgJsClass.gallery.vars.cgMessagesContainerPro){
        cgJsClass.gallery.vars.cgMessagesContainerPro.addClass('cg_hide');
    }

    cgJsClass.gallery.vars.cgMessagesContainerProIsVisible = false;

    cgJsClass.gallery.function.general.tools.backdropHide();

    if(cgJsClass.gallery.vars.dom.body.hasClass('cg_show_select_vote_multiple_stars_opened')){
        cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
        cgJsClass.gallery.vars.dom.body.removeClass('cg_no_scroll');
    }

};
cgJsClass.gallery.function.message.removeCloseMessageFrameOnBodyClick = function(){

    jQuery('body.cg_message_opened').off('click');
    jQuery('body').removeClass('cg_message_opened');

};
cgJsClass.gallery.function.message.resize = function (isPro){

    if(isPro){
        var $cgMessagesContainerPro = cgJsClass.gallery.vars.cgMessagesContainerPro;
        var windowWidth = jQuery(window).width();
        if(windowWidth < 500){
            $cgMessagesContainerPro.width(windowWidth-30);// -20 for slight space between message and border
        }else{
            $cgMessagesContainerPro.removeAttr('style');
        }

        cgJsClass.gallery.function.message.setScrollForContainerIfRequired($cgMessagesContainerPro,false);

    }else{

        var $cgMessagesContainer = cgJsClass.gallery.vars.cgMessagesContainer;
        var left = jQuery(window).width()/2-250/2;
        $cgMessagesContainer.css('left',left+'px');
        //$cgMessagesContainer.removeClass('cg_hide');

    }


};
cgJsClass.gallery.function.message.setScrollForContainerIfRequired = function ($cgMessagesContainer,isRemoveClassCgHide){

    var windowHeight = jQuery(window).height();

    var maxHeight = windowHeight/100*75-50;
    $cgMessagesContainer.find('#cgMessagesContent').css('max-height',maxHeight+'px');// set max height to go sure that full message is visible

    $cgMessagesContainer.addClass('cg_visibility_hidden');

    if(isRemoveClassCgHide){
        $cgMessagesContainer.removeClass('cg_hide');
    }

    var cgMessagesContainerCurrentMaxHeight = parseInt($cgMessagesContainer.find('#cgMessagesContent').css('max-height'));// set max height to go sure that full message is visible

    var $cgMessagesContent = $cgMessagesContainer.find('#cgMessagesContent');

    $cgMessagesContent.css('max-height','unset');

    var cgMessagesContainerHeight = $cgMessagesContainer.outerHeight();

    if(cgMessagesContainerHeight > windowHeight/100*75 ){// +20 is for some space from bottom, 25 % is space from top
        $cgMessagesContent.addClass('cg_overflow_y_scroll');
    }else{
        $cgMessagesContent.removeClass('cg_overflow_y_scroll');
    }

    $cgMessagesContent.css('max-height',cgMessagesContainerCurrentMaxHeight+'px');

    $cgMessagesContainer.removeClass('cg_visibility_hidden');

};