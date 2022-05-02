cgJsClass.gallery.views.fullwindow.openFunction = function (gid,$openButton) {

    if(cgJsData[gid].vars.currentLook=='blog'){
        cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// Do not remove!!! To go sure that div will be not displayed before blog view loader removed.
    }

    // remember, then switch views in full window is not possible, thats why that can be done!
    if(cgJsData[gid].options.pro.SliderFullWindow==1 || cgJsData[gid].options.visual.BlogLookFullWindow==1){
        cgJsData[gid].vars.previousLook = cgJsData[gid].vars.currentLook;
    }

    cgJsData[gid].vars.widthmainPrevious = cgJsData[gid].vars.widthmain;

    var BlogLookFullWindowInitiated = false;

    //if slider then open as slider
    if(cgJsData[gid].options.visual.BlogLookFullWindow==1 && cgJsData[gid].vars.currentLook!='slider'){
        if(cgJsData[gid].vars.currentLook!='blog'){
            BlogLookFullWindowInitiated = true;
        }
        cgJsData[gid].vars.currentLook='blog';
    }// if blog then still open as blog
    else if(cgJsData[gid].options.pro.SliderFullWindow==1 && cgJsData[gid].vars.currentLook!='blog'){
        cgJsData[gid].vars.currentLook='slider';
        sliderView = true;
    }

    cgJsClass.gallery.upload.functions.close(gid);

    if(cgJsData[gid].vars.currentLook=='blog'){
        cgJsData[gid].vars.mainCGdiv.addClass('mainCGdivFullWindowBlogView');
        cgJsClass.gallery.blogLogic.addVisibilityHiddenToCgCenterDivBlogObjects(gid);
    }

    cgJsData[gid].vars.mainCGdiv.addClass('cg_display_inline_block');
    cgJsData[gid].vars.mainCGallery.addClass('cg_full_window');

    cgJsClass.gallery.vars.fullwindow = gid;
    cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened = false;
    cgJsClass.gallery.vars.isInitFullWindowOpen = true;

    cgJsData[gid].vars.cgCenterDivLastHeight = null;

    if(cgJsData[gid].vars.currentLook=='blog'){
        var prepareResizeFullWindow = cgJsClass.gallery.blogLogic.prepareResizeFullWindow(gid);
    }

    var $mainCGdivHelperParent = cgJsData[gid].vars.mainCGdivHelperParent;
    $mainCGdivHelperParent.find('#mainCGslider'+gid).addClass('cg_hide_override');
    $mainCGdivHelperParent.appendTo('body');

    var $mainCGdivFullWindowConfigurationArea = jQuery('#mainCGdivFullWindowConfigurationArea'+gid);
    $mainCGdivFullWindowConfigurationArea.removeClass('cg_opened');
    $mainCGdivHelperParent.find('.cg_sort_div').appendTo($mainCGdivFullWindowConfigurationArea);
    $mainCGdivHelperParent.find('.cg-cat-select-area').appendTo($mainCGdivFullWindowConfigurationArea);

    cgJsClass.gallery.categories.setRemoveTitleAttributeForSmallWindow();

    // is required because full window might clicked right after load!
    cgJsClass.gallery.sorting.showRandomButtonInstantly(gid);

    var sliderView = false;

    if(cgJsData[gid].vars.currentLook=='slider'){
        sliderView = true;
    }

    if(sliderView){

        if(cgJsData[gid].options.pro.SliderFullWindow==1){
            $mainCGdivHelperParent.find('.cg_gallery_thumbs_control').addClass('cg_hide');// switch views can be removed then
            $mainCGdivHelperParent.find('.cg_header').addClass('cg_hide');// complete header can be removed
        }

        cgJsClass.gallery.views.switchView.sortViewSlider(gid);
        $mainCGdivHelperParent.find('.cg_further_images_container').addClass('cg_hide');
    }

    // jQuery('#mainCGdivHelperParent'+gid).addClass('cg_hide').appendTo('body').removeClass('cg_hide').addClass('cg_blink_image_appear_gallery_load');
    $mainCGdivHelperParent.find('.cg-cat-select-area-container').addClass('cg_hide');
    $mainCGdivHelperParent.find('.cg_header .cg-center-image-close').removeClass('cg_hide');
    $mainCGdivHelperParent.find('.cg-center-image-fullwindow.cg_gallery_control_element').addClass('cg_hide');
    $mainCGdivHelperParent.find('.cg-inside-center-image-div').addClass('cg-center-image-close-fullwindow').removeClass('cg-center-image-fullwindow');
    cgJsClass.gallery.vars.dom.body.addClass('cg_body_overflow_hidden');
    cgJsClass.gallery.vars.dom.html.addClass('cg_no_scroll cg_body_overflow_hidden');
    //cgJsData[gid].vars.cgCenterDivAppearenceHelper.removeClass('cg_hide');
    cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');

    if(cgJsData[gid].vars.currentLook!='blog'){
        cgJsClass.gallery.views.initOrderGallery(gid,false,null,$openButton.attr('data-cg-real-id'),false,false,false,sliderView);
    }

    $mainCGdivHelperParent.find('#mainCGdiv'+gid).removeClass('cg_hide_override');
    $mainCGdivHelperParent.find('#mainCGslider'+gid).removeClass('cg_hide_override');
    $mainCGdivHelperParent.find('.cg-header-controls-show-only-full-window').removeClass('cg_hide');
    $mainCGdivHelperParent.find('.cg_sort_div .cg-gallery-upload').addClass('cg_hide');

    // FullSize is full screen and full size gallery is full window
    if(!cgJsClass.gallery.vars.fullscreen && cgJsData[gid].options.general.FullSize==1 && cgJsData[gid].options.general.FullSizeGallery==1){
        $mainCGdivHelperParent.find('.cgCenterDiv .cg-fullscreen-button').removeClass('cg_hide');
        $mainCGdivHelperParent.find('.cg-center-image-close-fullwindow').removeClass('cg_hide');
    }

    if(cgJsClass.gallery.vars.isMobile==true){
        $mainCGdivHelperParent.find('#cgFullScreenButton'+gid).addClass('cg_hide');
        if(cgJsData[gid].vars.currentLook=='blog'){
            $mainCGdivHelperParent.find('.cgCenterDiv .cg-fullscreen-button').addClass('cg_hide');
        }
    }

    var isBlogLogicChangeWidthOnly = false;

    if(cgJsData[gid].vars.currentLook=='blog' && !BlogLookFullWindowInitiated){
        cgJsClass.gallery.blogLogic.changeWidth(prepareResizeFullWindow.widthNowForBlogView,prepareResizeFullWindow.factor,$mainCGdivHelperParent,gid);
        isBlogLogicChangeWidthOnly = true;
    }

    if(cgJsData[gid].vars.currentLook=='blog'){
        cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// Do not remove!!! To go sure that div will be not displayed before blog view loader removed.
    }

    if(cgJsData[gid].vars.currentLook=='blog' && BlogLookFullWindowInitiated){// blogview has to be created then
        $mainCGdivHelperParent.find('.cg_header .cg-center-image-close-fullwindow, .cg_header .cg-fullscreen-button').addClass('cg_hide');// full screen and close button can be also removed then, because available in single view, same behaviour like open in full window slider
        $mainCGdivHelperParent.find('.cg_gallery_thumbs_control').addClass('cg_hide');// switch views can be removed then
        cgJsData[gid].vars.mainCGdivHelperParent.find('.cg_header .cg-gallery-upload, .cg_header .cg-fullwindow-configuration-button').addClass('cg_hide');// upload button and categoriesSearchSortButton can be also removed then in header
        cgJsClass.gallery.blogLogic.reset(gid);// reset for sure
        cgJsData[gid].vars.mainCGdiv.removeClass('cg_display_inline_block').addClass('cg_margin_0_auto');
        cgJsClass.gallery.blogLogic.init(jQuery,gid,null,null,null,true,false,false,false,false,$openButton.attr('data-cg-real-id'),false,BlogLookFullWindowInitiated);
        cgJsClass.gallery.vars.isInitFullWindowOpen = false;
    }

    if(cgJsData[gid].options.pro.SliderFullWindow==1 || cgJsData[gid].options.visual.BlogLookFullWindow==1){
        cgJsData[gid].vars.mainCGdivHelperParent.find('.cg_header .cg-gallery-upload, .cg_header .cg-fullwindow-configuration-button').addClass('cg_hide');// upload button and categoriesSearchSortButton can be also removed then in header
        $mainCGdivHelperParent.find('.cg_gallery_thumbs_control').addClass('cg_hide');// switch views can be removed then
        $mainCGdivHelperParent.find('.cg_header .cg-center-image-close-fullwindow, .cg_header .cg-fullscreen-button').addClass('cg_hide');// full screen and close button can be also removed then, because available in single view, same behaviour like open in full window slider
    }else{
        if(cgJsData[gid].options.general.FullSizeGallery==1){
            $mainCGdivHelperParent.find('.cg_header .cg-center-image-close-fullwindow').removeClass('cg_hide');
        }else{
            $mainCGdivHelperParent.find('.cg_header .cg-center-image-close-fullwindow').addClass('cg_hide');
        }
    }

    cgJsClass.gallery.views.fullwindow.checkAndHideFullWindowConfigurationButton(gid);

    if(cgJsData[gid].vars.currentLook=='blog' && $openButton.attr('data-cg-real-id')){
        cgJsClass.gallery.blogLogic.scrollToElement(gid,$openButton,isBlogLogicChangeWidthOnly);
    }else if(cgJsData[gid].vars.currentLook=='blog'){
        cgJsClass.gallery.blogLogic.hideLoader(gid);
        cgJsClass.gallery.blogLogic.removeVisibilityHiddenFromCgCenterDivBlogObjects(gid);
    }

    cgJsData[gid].vars.mainCGdiv.css('height','unset');

    if(!$openButton.attr('data-cg-real-id')){
        cgJsClass.gallery.vars.isHashJustChangedNewLogic = true;
        window.location.hash = '#cgFullWindowOpened';
    }

    setTimeout(function (){
        cgJsClass.gallery.function.general.tools.checkIfCloseFullWindowButtonIsRequiredBecauseOfNoContent(gid);
    },100);

};
