cgJsClass.gallery.blogLogic = {
    init: function (jQuery,gid,openPage,calledFromUpload,openImage,stepChange,viewChange,randomButtonClicked,isCopyUploadToAnotherGallery,isJustSetWidth,fullWindowBlogLogicRealIdToShow,isFromCheckStepsCutImageData,BlogLookFullWindowInitiated) {
        //debugger
        //console.trace();
        // gallery index
        var gid = gid;

        //!IMPORTANT current view look for resize
        cgJsData[gid].vars.currentLook='blog';

        if(cgJsData[gid].image.length<1){
            return;
        }

        var $ = jQuery;

        var $mainCGallery = cgJsData[gid].vars.mainCGallery;
        var $mainCGslider = cgJsData[gid].vars.mainCGallery.find('#mainCGslider'+gid);
        var $mainCGdiv = cgJsData[gid].vars.mainCGdiv;

        $mainCGallery.addClass('cg_blog').removeClass('cg_slider');

        if(cgJsClass.gallery.vars.fullwindow==gid){
            // -40 wegen padding 20 rechts links und 15 wege scroll bar die beim parent hinzugefügt wird
            //var widthMainCGallery = $(window).width()-55;
            var widthMainCGallery = $(window).width()-cgJsClass.gallery.function.general.tools.getScrollbarWidthDependsOnBrowser();
        }else{
            var widthMainCGallery = $('#mainCGdivContainer'+gid).width();
        }

        if(widthMainCGallery<247){
            widthMainCGallery = 247;
        }

        var widthmain = widthMainCGallery;

        if(widthmain>cgJsClass.gallery.vars.maxWidthBlogView){
            //widthmain = cgJsClass.gallery.vars.maxWidthBlogView;
        }

        var widthmainForCalculation = widthmain - parseInt($mainCGdiv.css('padding-left')) - parseInt($mainCGdiv.css('padding-right'));
       cgJsData[gid].vars.widthmainForCalculation = widthmainForCalculation;
        if(cgJsClass.gallery.vars.fullwindow){
            cgJsData[gid].vars.mainCGdivHelperChild.width((cgJsData[gid].vars.widthmainForCalculation+2));
        }

        cgJsClass.gallery.views.functions.destroyRangeSlider(gid);

        // Wenn pagination an ist, dann muss der erste Width Wert hier eingetragen werden


        // hide to go sure, might be not always be hidden
        // do it only in fullwindow
        if(cgJsData[gid].vars.cgCenterDiv){
            if(cgJsClass.gallery.vars.fullwindow){
                cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide');
                cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// Do not remove!!! To go sure that div will be not displayed before blog view loader removed.
            }
        }

        // reset gallery content here completely
        //$mainCGallery.find('.cg_show').remove();
        //$mainCGslider.empty();

        /*for(var realId in cgJsData[gid].imageObject){
            if(!cgJsData[gid].imageObject.hasOwnProperty(realId)){
                break;
            }
            delete cgJsData[gid].imageObject[realId];
        }*/
        cgJsData[gid].vars.$cgVerticalSpaceCreatorThumbView = null;

        cgJsData[gid].vars.cgLdsDualRingCGcenterDivHide.addClass('cg_hide');

     //   if(cgJsData[gid].vars.widthmainForCalculation<=cgJsClass.gallery.vars.maxWidthBlogView){
            $mainCGdiv.css('width',widthmain+'px');
      //  }

        $mainCGallery.css('width',100+'%');
        $mainCGallery.css('visibility','hidden');
        $mainCGallery.removeClass('cg_fade_in_new');

        cgJsData[gid].vars.cgCenterDiv.css('width',widthmainForCalculation+'px');
        cgJsData[gid].vars.widthmain = widthmain;

        $mainCGallery.removeClass('cg_thumb_look');

        $mainCGallery.find('.cg_show').addClass('cg_hide');// for gallery
        $mainCGslider.find('.cg_show').addClass('cg_hide');// for slider

        cgJsClass.gallery.views.functions.checkAndAppendFromSliderToGallery($mainCGallery,$mainCGslider);

        if(openPage==true || viewChange==true){
            $mainCGallery.removeClass('cg_fade_in_new').addClass('cg_hidden');
        }

        // manchmal wird width nicht gesetzt, deswegen sicherheithalber nochmal setzen
        if(openPage === true){
            if($mainCGdiv.css('width')!=true){
                $mainCGallery.css('visibility','hidden');
                setTimeout(function () {
                    //$mainCGdiv.css('width',cgJsData[gid].vars.widthmain+'px');
                    setTimeout(function () {
                        //          $mainCGallery.css('visibility','visible').addClass('cg_fade_in_new');
                    },100);
                },100);
            }
        }else{

            $mainCGallery.addClass('cg_hidden');
            $mainCGallery.removeClass('cg_fade_in');
            $mainCGallery.css('visibility','visible');
        }

        $mainCGdiv.find('#cgVerticalSpaceCreator'+gid).remove();

        // cgJsClass.gallery.resize.galleryIcons($mainCGallery,openPage,false,gid,widthmain);

        var indexToStart = 0;

        // find out to where to start blog view then
        if(fullWindowBlogLogicRealIdToShow){
            $.each(cgJsData[gid].image, function( index,value ) {
                var firstKey = Object.keys(value)[0];
                var realId = cgJsData[gid].image[index][firstKey]['id'];
                if(realId==fullWindowBlogLogicRealIdToShow){
                    indexToStart = index;
                    return false;
                }
            });
        }

        // set URL of first image in image data then
        if(isFromCheckStepsCutImageData && cgJsClass.gallery.vars.fullwindow){
            $.each(cgJsData[gid].image, function( index,value ) {
                var firstKey = Object.keys(value)[0];
                var realId = cgJsData[gid].image[index][firstKey]['id'];
                cgJsClass.gallery.views.singleView.createImageUrl(gid,realId);
                return false;
            });
        }

      //  console.log('indexClicked');
     //   console.log(indexToStart);

        if(indexToStart>5){
            indexToStart = indexToStart-5;
          //  console.log('indexToStart');
         //   console.log(indexToStart);
            cgJsData[gid].vars.cgLdsDualRingCGcenterDivHide.removeClass('cg_hide');
        }

        var indexTotal;
        var blogViewImagesLoadedCount = 0;

        var isLoopStarted = false;

        if(!isJustSetWidth){

            cgJsData[gid].cgCenterDivBlogObjects = [];

            $.each(cgJsData[gid].image, function( index,value ) {
                if(index < indexToStart && !(indexToStart <= 5)){return;}
                if(!isLoopStarted){
                    cgJsData[gid].vars.blogViewImagesLoadedFirstOrder = index;
                    isLoopStarted = true;
                }
                //console.log('blogViewImagesLoadedCount')
                //console.log(blogViewImagesLoadedCount)

                cgJsClass.gallery.views.singleView.openImage($,index,false,gid,'right',true,false,true,false,false,blogViewImagesLoadedCount,false,fullWindowBlogLogicRealIdToShow,BlogLookFullWindowInitiated);
              //  if(index>indexToStart+10){return;}// then no further processing required
                blogViewImagesLoadedCount = blogViewImagesLoadedCount + 1;
                indexTotal = index;
            });
        }

        if(cgJsData[gid].vars.blogViewImagesLoadedFirstOrder===0){
            cgJsData[gid].vars.cgLdsDualRingCGcenterDivHide.addClass('cg_hide');
        }else{
            cgJsData[gid].vars.cgLdsDualRingCGcenterDivHide.removeClass('cg_hide');
        }

        // has to be done after gallery load!
        cgJsData[gid].vars.mainCGallery.find('.cg_position_hr_1, .cg_position_hr_2, .cg_position_hr_3').remove();
        cgJsData[gid].vars.mainCGallery.find('.cg-slider-range-container').remove();

        $mainCGdiv.find('#cgLdsDualRingMainCGdivHide'+gid).addClass('cg_hide');
        if(!cgJsData[gid].vars.closeEventInitWithDataCGrealIdCloseButton){
            $mainCGallery.removeClass('cg_hide cg_hidden').addClass('cg_fade_in');
        }
        cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');

        cgJsClass.gallery.vars.switchViewsClicked=false;

        if(cgJsData[gid].vars.blogViewImagesLoadedLastOrder+1==Object.keys(cgJsData[gid].image).length){
            cgJsData[gid].vars.cgLdsDualRingCGcenterDivLazyLoader.addClass('cg_hide');
        }

        if(! cgJsData[gid].vars.blogViewImagesLoopOneTimeLoaded && indexTotal+1 == Object.keys(cgJsData[gid].image).length){// then must be loaded less then 10
            cgJsData[gid].vars.cgLdsDualRingCGcenterDivLazyLoader.addClass('cg_hide');
        }

        if(Object.keys(cgJsData[gid].image).length <= 10){
          //  if(cgJsData[gid].vars.$cg_further_images_container_bottom){
         //       cgJsData[gid].vars.$cg_further_images_container_bottom.removeClass('cg_hide');
           // }
        //    cgJsData[gid].vars.cgLdsDualRingCGcenterDivLazyLoader.addClass('cg_hide');
        }

        if(Object.keys(cgJsData[gid].image).length == 11){// exception for 11, because then all images can be loaded, otherwise 11 is not shown, research why
       //     if(cgJsData[gid].vars.$cg_further_images_container_bottom){
       //         cgJsData[gid].vars.$cg_further_images_container_bottom.removeClass('cg_hide');
         //   }
     //       cgJsData[gid].vars.cgLdsDualRingCGcenterDivLazyLoader.addClass('cg_hide');
        }

        if(Object.keys(cgJsData[gid].image).length <= 21 && isFromCheckStepsCutImageData){// exception for 11, because then all images can be loaded, otherwise 11 is not shown, research why
            cgJsClass.gallery.views.clickFurtherImagesStep.cloneStep(gid,cgJsData[gid].vars.$cg_further_images_container_top,true);
        }

        cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// Do not remove!!! To go sure that div will be not displayed before blog view loader removed.

        if((calledFromUpload && !isCopyUploadToAnotherGallery) || openPage){
            var $openButton = $('<div data-cg-real-id="'+cgJsData[gid].vars.openedRealIdAfterUploadOrOnPageLoad+'"></div>');
            var $cgCenterDivBlogObject = cgJsData[gid].cgCenterDivBlogObject[$openButton.attr('data-cg-real-id')];
            // might be also undefined!
            if($cgCenterDivBlogObject && $cgCenterDivBlogObject.length){// if not exists then must be called after image remove in full window
                if(cgJsClass.gallery.vars.fullwindow){
                    cgJsData[gid].vars.mainCGdivHelperParent.animate({
                        scrollTop: cgJsData[gid].cgCenterDivBlogObject[$openButton.attr('data-cg-real-id')].position().top+cgJsData[gid].vars.mainCGallery.position().top+10+'px'
                    }, 0, function () {
                    });
                }else{
                    cgJsData[gid].cgCenterDivBlogObject[$openButton.attr('data-cg-real-id')].get(0).scrollIntoView();
                }
            }
        }

    },
    scrollToElement: function (gid,$openButton,isBlogLogicChangeWidthOnly){

        cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// Do not remove!!! To go sure that div will be not displayed before blog view loader removed.
        cgJsData[gid].vars.mainCGdivHelperParent.addClass('cg_no_scroll');

      //  setTimeout(function () {
            //cgJsClass.gallery.blogLogic.addVisibilityHiddenToCgCenterDivBlogObjects(gid);
            //   if(!isBlogLogicChangeWidthOnly){
            cgJsData[gid].vars.mainCGdivHelperParent.find('.cg_header .cg_thumbs_and_categories_control').addClass('cg_visibility_hidden');
                cgJsData[gid].vars.stepsNavigationTop.addClass('cg_visibility_hidden');
                cgJsClass.gallery.blogLogic.showLoader(gid);
      //      }
         //
            if(cgJsData[gid].cgCenterDivBlogObject[$openButton.attr('data-cg-real-id')]){
                cgJsData[gid].vars.cgLdsDualRingDivGalleryHide.addClass('cg_hide').removeClass('cg_padding_top_75');
                setTimeout(function () {
                    cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// Do not remove!!! To go sure that div will be not displayed before blog view loader removed.
                        cgJsData[gid].vars.mainCGdivHelperParent.animate({
                        //scrollTop: cgJsData[gid].cgCenterDivBlogObject[$openButton.attr('data-cg-real-id')].position().top+cgJsData[gid].vars.mainCGallery.position().top+cgJsData[gid].vars.cgLdsDualRingDivGalleryHide.height()+75+'px'
                        //scrollTop: cgJsData[gid].cgCenterDivBlogObject[$openButton.attr('data-cg-real-id')].position().top+cgJsData[gid].vars.mainCGallery.position().top+'px'
                        scrollTop: (cgJsData[gid].cgCenterDivBlogObject[$openButton.attr('data-cg-real-id')].attr('data-cg-order')==0) ? 0 : cgJsData[gid].cgCenterDivBlogObject[$openButton.attr('data-cg-real-id')].position().top+cgJsData[gid].vars.mainCGallery.position().top+10+'px'
                    }, 0, function () {
                          //  if(!isBlogLogicChangeWidthOnly){
                                cgJsClass.gallery.blogLogic.hideLoader(gid);
                                cgJsData[gid].vars.stepsNavigationTop.removeClass('cg_visibility_hidden');
                            cgJsData[gid].vars.mainCGdivHelperParent.find('.cg_header .cg_thumbs_and_categories_control').removeClass('cg_visibility_hidden');
                            //     }
                                cgJsClass.gallery.blogLogic.removeVisibilityHiddenFromCgCenterDivBlogObjects(gid);
                            cgJsData[gid].vars.mainCGdivHelperParent.removeClass('cg_no_scroll');
                            setTimeout(function (){
                                cgJsClass.gallery.function.general.tools.tooltip.addClass('cg_hide');// to avoid possible tooltip appearence if mouse is onload hovered over a tooltip box
                            },50);
                        });
                },1000);
            }else{
                cgJsClass.gallery.blogLogic.hideLoader(gid);
                cgJsData[gid].vars.mainCGdiv.removeClass('cg_hidden');
                cgJsClass.gallery.blogLogic.removeVisibilityHiddenFromCgCenterDivBlogObjects(gid);
                cgJsData[gid].vars.cgLdsDualRingDivGalleryHide.addClass('cg_hide').removeClass('cg_padding_top_75');
                cgJsData[gid].vars.mainCGdivHelperParent.removeClass('cg_no_scroll');
                setTimeout(function (){
                    cgJsClass.gallery.function.general.tools.tooltip.addClass('cg_hide');// to avoid possible tooltip appearence if mouse is onload hovered over a tooltip box
                },50);
            }

            cgJsClass.gallery.views.singleView.createImageUrl(gid,$openButton.attr('data-cg-real-id'));
            cgJsClass.gallery.views.currentScrollImageDataImageIdBlogViewFullWindow = 0;// ! reset here!
            cgJsClass.gallery.views.currentScrollImageDataOrderBlogViewFullWindow = undefined;// ! reset here!
            //cgJsClass.gallery.views.currentScrollImageDataOrderBlogViewFullWindowCalculation(gid,$openButton.attr('data-cg-real-id'));
    //    },0);

    },
    addVisibilityHiddenToCgCenterDivBlogObjects: function (gid){
        if(cgJsData[gid].cgCenterDivBlogObjects){
            cgJsData[gid].cgCenterDivBlogObjects.forEach(function ($object){
                $object.addClass('cg_visibility_hidden');
            });
        }
    },
    removeVisibilityHiddenFromCgCenterDivBlogObjects: function (gid){
        if(cgJsData[gid].cgCenterDivBlogObjects){
            cgJsData[gid].cgCenterDivBlogObjects.forEach(function ($object,index){
                if(index==0){
                    cgJsClass.gallery.views.singleView.createImageUrl(gid,$object.attr('data-cg-real-id'));
                }
                $object.removeClass('cg_visibility_hidden');
            });
        }
    },
    prepareResizeFullWindow: function (gid){

        // width main can be taken because will be calculated for every logic start
        // and taken for cgCenterDiv
        var widthBeforeForBlogView = cgJsData[gid].vars.widthmain;
        var widthNowForBlogView = jQuery(window).width()-cgJsClass.gallery.function.general.tools.getScrollbarWidthDependsOnBrowser();
        if(widthNowForBlogView>cgJsClass.gallery.vars.maxWidthBlogView){
            widthNowForBlogView = cgJsClass.gallery.vars.maxWidthBlogView;
        }
        // because of 20 padding left and right
        // widthNowForBlogView = widthNowForBlogView+40;
        var factor = widthNowForBlogView/widthBeforeForBlogView;

        cgJsData[gid].vars.widthmain = widthNowForBlogView;

        cgJsData[gid].vars.widthmainForCalculation = cgJsData[gid].vars.widthmain - parseInt(cgJsData[gid].vars.mainCGdiv.css('padding-left')) - parseInt(cgJsData[gid].vars.mainCGdiv.css('padding-right'));

        cgJsData[gid].vars.mainCGdiv.width(widthNowForBlogView).removeClass('cg_display_inline_block').addClass('cg_display_block');

        if(!cgJsClass.gallery.vars.isMobile){
            //cgJsData[gid].vars.mainCGdiv.addClass('cg_margin_0_auto');
        }

        return {'factor':factor,'widthNowForBlogView':widthNowForBlogView};

    },
    showLoader: function (gid){

        cgJsData[gid].vars.cgCenterDivLoaderContainer.addClass('cg_hidden').removeClass('cg_hide cg_visibility_visible');
        cgJsData[gid].vars.cgCenterDivLoaderContainerBackdrop.addClass('cg_hidden').removeClass('cg_hide cg_visibility_visible');

        var multiplikator = 60;
        if(cgJsClass.gallery.vars.isMobile==true){
            multiplikator = 40;
        }

        cgJsData[gid].vars.cgCenterDivLoaderContainer.find('.cg-center-image.cg-center-div-skeleton-box').height(jQuery(window).height()/100*multiplikator);

        cgJsData[gid].vars.cgCenterDivLoaderContainer.removeClass('cg_hidden').addClass('cg_visibility_visible');
        cgJsData[gid].vars.cgCenterDivLoaderContainerBackdrop.removeClass('cg_hidden').addClass('cg_visibility_visible');

    },
    hideLoader: function (gid){

        cgJsData[gid].vars.cgCenterDivLoaderContainer.addClass('cg_hide cg_hidden').removeClass('cg_visibility_visible');
        cgJsData[gid].vars.cgCenterDivLoaderContainerBackdrop.addClass('cg_hide cg_hidden').removeClass('cg_visibility_visible');

        cgJsData[gid].vars.cg_sort_div_blogLookFullWindow.removeClass('cg_hidden');
        cgJsData[gid].vars.mainCGdivFullWindowConfigurationArea.removeClass('cg_hidden');

    },
    setWidthMainCGdivFullWindowConfigurationArea: function (gid){

        if(cgJsClass.gallery.vars.isMobile){
            cgJsData[gid].vars.mainCGdivFullWindowConfigurationArea.css('width',
                (cgJsData[gid].vars.mainCGdivHelperParent.outerWidth(true) - jQuery.position.scrollbarWidth()+4)+'px'
            );
        }else{
            cgJsData[gid].vars.mainCGdivFullWindowConfigurationArea.css('width',
                (cgJsData[gid].vars.mainCGdivHelperParent.outerWidth(true) - jQuery.position.scrollbarWidth())+'px'
            );
        }

    },
    setTopMainCGdivFullWindowConfigurationArea: function (gid){

        cgJsData[gid].vars.mainCGdivFullWindowConfigurationArea.css('top',
            cgJsData[gid].vars.cg_sort_div_blogLookFullWindow.outerHeight(true)+'px'
        );

    },
    changeWidth: function (widthNowForBlogView,factor,$mainCGdivHelperParent,gid,isClosingFullWindow,isFromResize){

        // go sure if multiple shortcodes are inserted with cgJsClass.gallery.vars.fullwindow!=gid, required only then
        // for mobile orientation change necessary
        if(isFromResize && cgJsClass.gallery.vars.fullwindow && !widthNowForBlogView && cgJsClass.gallery.vars.fullwindow!=gid  && cgJsData[gid].vars.currentLook=='blog'){
            widthNowForBlogView = cgJsData[gid].vars.mainCGdivHelperParent.width()-22;// 21.10.2022 -> not sure why -22 in the moment
            cgJsData[gid].vars.mainCGdiv.width(widthNowForBlogView);
            cgJsData[gid].vars.widthmainForCalculation = widthNowForBlogView;
        }

        // because of 20 padding left and right will be added
        widthNowForBlogView = widthNowForBlogView-40;

        if(!isFromResize){
            cgJsData[gid].cgCenterDivBlogObjects.forEach(function ($object){
                $object.addClass('cg_visibility_hidden');
            });
            // important: otherwise might be visible images in background for a short moment
            cgJsData[gid].vars.mainCGdiv.addClass('cg_hidden');
        }

        if(isFromResize){
/*            cgJsClass.gallery.views.addRemoveSticky(cgJsData[gid].vars.mainCGdivHelperParent,cgJsData[gid].vars.mainCGdivHelperParent.scrollTop(),true,gid);
            cgJsClass.gallery.blogLogic.setWidthMainCGdivFullWindowConfigurationArea(gid);
            cgJsClass.gallery.blogLogic.setTopMainCGdivFullWindowConfigurationArea(gid);*/
        }

        $mainCGdivHelperParent.find('.cgCenterDivForBlogView').each(function (index){

            var $cgCenterDiv = jQuery(this);

            if(widthNowForBlogView){
                $cgCenterDiv.width(widthNowForBlogView);
            }
            //console.log(index);
            cgJsClass.gallery.views.singleView.openImage(jQuery,index,false,gid,'right',false,false,true,true,false,false,false,false,isClosingFullWindow);

        });

        cgJsData[gid].vars.mainCGdiv.removeClass('cg_hidden');

        cgJsClass.gallery.vars.isInitFullWindowOpen = false;

        // go sure if multiple shortcodes are inserted with cgJsClass.gallery.vars.fullwindow==gid
        // for mobile orientation change necessary
        if(cgJsClass.gallery.vars.fullwindow && cgJsClass.gallery.vars.fullwindow==gid){
            cgJsData[gid].vars.mainCGdivHelperChild.width((cgJsData[gid].vars.widthmainForCalculation+2));
        }

    },
    reset: function (gid){

        cgJsData[gid].vars.mainCGdiv.find('.cgCenterDivForBlogView').remove();
        cgJsData[gid].vars.blogViewImagesLoadedFirstOrder = null;
        cgJsData[gid].vars.blogViewImagesLoaded = false;
        cgJsData[gid].vars.blogViewImagesLoadedGid = 0;
        cgJsData[gid].vars.blogViewImagesLoadedLastOrder = 0;
        cgJsData[gid].vars.cgLdsDualRingCGcenterDivLazyLoader.addClass('cg_hide');
        cgJsData[gid].vars.blogViewImagesLoopOneTimeLoaded = false;
        cgJsData[gid].vars.blogViewImagesLoadedFirstRealId = false;


    }
};
