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
        BlogLookFullWindowInitiated = true;
        cgJsData[gid].vars.currentLook='blog';
    }// if blog then still open as blog
    else if(cgJsData[gid].options.pro.SliderFullWindow==1 && cgJsData[gid].vars.currentLook!='blog'){
        cgJsData[gid].vars.currentLook='slider';
        sliderView = true;
    }

    // will not be closed since 22.10.2022, because upload confirmation maybe appeared and has to be read!
    //cgJsClass.gallery.upload.functions.close(gid);

    cgJsData[gid].vars.mainCGdiv.addClass('mainCGdivFullWindowBlogView');

    if(cgJsData[gid].vars.currentLook=='blog'){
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
    var $mainCGdivHelperChild = $mainCGdivHelperParent.find('.mainCGdivHelperChild');
    cgJsData[gid].vars.mainCGdivHelperChild = $mainCGdivHelperChild;
    $mainCGdivHelperParent.find('#mainCGslider'+gid).addClass('cg_hide_override');
    $mainCGdivHelperParent.appendTo('body');

    var $mainCGdivFullWindowConfigurationArea = jQuery('#mainCGdivFullWindowConfigurationArea'+gid);
    $mainCGdivFullWindowConfigurationArea.removeClass('cg_opened');
    var $cg_sort_div = $mainCGdivHelperParent.find('.cg_sort_div');
    var $cg_sort_div_clone_blogLookFullWindow = $cg_sort_div.clone();
    cgJsData[gid].vars.mainCGdiv.find('.cg_header').removeClass('cg_hide').find('#cgGalleryViewSortControl'+gid).removeClass('cg_hide');// might be hidden if everything is deactivated, search, sort, in gallery upload form
    cgJsData[gid].vars.cg_sort_div_original_source = $cg_sort_div;
    $mainCGdivHelperParent.find('.cg-cat-select-area').appendTo($mainCGdivFullWindowConfigurationArea);
    $mainCGdivHelperParent.find('.cg-cat-select-area-show-less').clone().removeClass('cg_hide').removeAttr('data-cg-tooltip').appendTo($mainCGdivFullWindowConfigurationArea);

    $cg_sort_div_clone_blogLookFullWindow.insertAfter($cg_sort_div);
    $mainCGdivFullWindowConfigurationArea.prepend($cg_sort_div);
    cgJsData[gid].vars.cg_sort_div_blogLookFullWindow = $cg_sort_div_clone_blogLookFullWindow;
    cgJsData[gid].vars.mainCGdivFullWindowConfigurationArea = $mainCGdivFullWindowConfigurationArea;

    if(cgJsData[gid].vars.currentLook=='blog'){
        $mainCGdivFullWindowConfigurationArea.addClass('cg_hidden');
        $cg_sort_div_clone_blogLookFullWindow.addClass('cg_hidden');
    }

    //$mainCGdivFullWindowConfigurationArea.addClass('cg_hidden');
    $cg_sort_div_clone_blogLookFullWindow.find('.cg_search_input_div').remove();
    $cg_sort_div_clone_blogLookFullWindow.find('.cg_select_order_label').remove();
    $cg_sort_div_clone_blogLookFullWindow.find('.cg_random_button').remove();
    cgJsData[gid].vars.cg_sort_div_blogLookFullWindow.addClass('cg_sticky');
    cgJsData[gid].vars.cg_sort_div_blogLookFullWindow.css('width',
        (cgJsData[gid].vars.mainCGdivHelperParent.outerWidth(true) - jQuery.position.scrollbarWidth())+'px'
    );

    if(cgJsData[gid].options.pro.CatWidget!=1){
        cgJsData[gid].vars.mainCGdivFullWindowConfigurationArea.find('.cg-cat-select-area').addClass('cg_hide');
    }

    var $cg_sort_div_mobile_left = jQuery('<div class="cg_sort_div_mobile_left"></div>');
    var $cg_sort_div_mobile_right = jQuery('<div class="cg_sort_div_mobile_right"></div>');

    var $searchButton = $mainCGdivHelperParent.find('.cg_header .cg-fullsize-div .cg-fullwindow-configuration-button').clone();
    $cg_sort_div_mobile_left.append($mainCGdivHelperParent.find('.cg_further_images_and_top_controls_container').clone());
    $cg_sort_div_mobile_left.prepend($searchButton);
    $cg_sort_div_mobile_left.append($cg_sort_div_clone_blogLookFullWindow.find('.cg-gallery-upload'));
    $searchButton.removeClass('cg_hide');

    $cg_sort_div_clone_blogLookFullWindow.append($cg_sort_div_mobile_left);
    $cg_sort_div_clone_blogLookFullWindow.append($cg_sort_div_mobile_right);


    if(cgJsData[gid].options.visual.EnableSwitchStyleGalleryButton == '1'){
        $cg_sort_div_mobile_right.append($mainCGdivHelperParent.find('.cg_gallery_thumbs_control .cg_switch_colors').clone());
    }

    if(cgJsData[gid].options.general.FullSize==1){
        $cg_sort_div_mobile_right.append($mainCGdivHelperParent.find('.cg_header .cg-fullsize-div .cg-fullscreen-button').clone().removeClass('cg_hide'));
    }

    $cg_sort_div_mobile_right.append($mainCGdivHelperParent.find('.cg_header .cg-fullsize-div .cg-center-image-close-fullwindow').clone().removeClass('cg_hide'));
    $mainCGdivHelperParent.find('.cg_header').css('width','inherit');
    if(cgJsData[gid].vars.$cg_further_images_container_bottom){
        cgJsData[gid].vars.$cg_further_images_container_bottom.addClass('cg_hide');
    }

    $mainCGdivFullWindowConfigurationArea.wrapInner( "<div class='mainCGdivFullWindowConfigurationAreaSub'></div>");

    cgJsClass.gallery.views.addRemoveSticky(cgJsData[gid].vars.mainCGdivHelperParent,cgJsData[gid].vars.mainCGdivHelperParent.scrollTop(),true);


    cgJsClass.gallery.blogLogic.setWidthMainCGdivFullWindowConfigurationArea(gid);
    //cgJsClass.gallery.blogLogic.setTopMainCGdivFullWindowConfigurationArea(gid);

    cgJsClass.gallery.categories.setRemoveTitleAttributeForSmallWindow();

    // is required because full window might clicked right after load!
    cgJsClass.gallery.sorting.showRandomButtonInstantly(gid);

        var sliderView = false;

    if(cgJsData[gid].vars.currentLook=='slider'){
        sliderView = true;
    }

    if(sliderView){

        if(cgJsData[gid].options.pro.SliderFullWindow==1){
            //$mainCGdivHelperParent.find('.cg_gallery_thumbs_control').addClass('cg_hide');// switch views can be removed then
            //$mainCGdivHelperParent.find('.cg_header').addClass('cg_hide');// complete header can be removed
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
    $mainCGdivHelperChild.find('> .mainCGdivFullWindowConfigurationArea').removeClass('cg_hide');
    //$mainCGdivHelperParent.find('.cg_sort_div .cg-gallery-upload').addClass('cg_hide');

    // FullSize is full screen and full size gallery is full window
    if(!cgJsClass.gallery.vars.fullscreen && cgJsData[gid].options.general.FullSize==1 && cgJsData[gid].options.general.FullSizeGallery==1){
        $mainCGdivHelperParent.find('.cgCenterDiv .cg-fullscreen-button').removeClass('cg_hide');
        if(cgJsData[gid].vars.currentLook=='slider'){
            //$mainCGdivHelperParent.find('.cg-center-image-close-fullwindow').removeClass('cg_hide');
        }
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

    if(cgJsData[gid].vars.currentLook=='blog'){// blogview has to be created then
        if(cgJsData[gid].vars.currentLook=='slider'){
            //$mainCGdivHelperParent.find('.cg_header .cg-center-image-close-fullwindow').addClass('cg_hide');// full screen and close button can be also removed then, because available in single view, same behaviour like open in full window slider
        }
        $mainCGdivHelperParent.find('.cg_gallery_thumbs_control').addClass('cg_hide');// switch views can be removed then
        if(cgJsData[gid].vars.currentLook=='slider'){
            //cgJsData[gid].vars.mainCGdivHelperParent.find('.cg_header .cg-fullwindow-configuration-button').addClass('cg_hide');// upload button and categoriesSearchSortButton can be also removed then in header
        }
        cgJsClass.gallery.blogLogic.reset(gid);// reset for sure
        cgJsData[gid].vars.mainCGdiv.removeClass('cg_display_inline_block').addClass('cg_margin_0_auto');
        cgJsClass.gallery.blogLogic.init(jQuery,gid,null,null,null,true,false,false,false,false,$openButton.attr('data-cg-real-id'),false,BlogLookFullWindowInitiated);
        cgJsClass.gallery.vars.isInitFullWindowOpen = false;
    }

    if(cgJsData[gid].options.pro.SliderFullWindow==1 || cgJsData[gid].options.visual.BlogLookFullWindow==1){
        if(cgJsData[gid].vars.currentLook=='slider'){
            //cgJsData[gid].vars.mainCGdivHelperParent.find('.cg_header .cg-fullwindow-configuration-button').addClass('cg_hide');// upload button and categoriesSearchSortButton can be also removed then in header
        }
        $mainCGdivHelperParent.find('.cg_gallery_thumbs_control').addClass('cg_hide');// switch views can be removed then
        if(cgJsData[gid].options.pro.SliderFullWindow==1){
            //$mainCGdivHelperParent.find('.cg_header .cg-center-image-close-fullwindow, .cg_header .cg-fullscreen-button').addClass('cg_hide');// full screen and close button can be also removed then, because available in single view, same behaviour like open in full window slider
        }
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

    if(cgJsData[gid].vars.currentLook=='blog'){
        cgJsClass.gallery.views.clickFurtherImagesStep.setBottomContainerAsText(gid);
    }

    cgJsData[gid].vars.mainCGdiv.css('height','unset');

};
