cgJsClass.gallery.views.singleView = {
    openImage:function ($,order,openComment,gid,direction,isGalleryOpened,isGalleryOpenedSliderLook,isBlogView,isResizeBlogViewOnly,isFirstScrollOrder,blogViewImagesLoadedCount,isFromTopScroll,fullWindowBlogLogicRealIdToShow,BlogLookFullWindowInitiated) {
        //console.trace();

        if(cgJsData[gid].vars.blogViewImagesLoaded && !isResizeBlogViewOnly){
            if(isBlogView){
                cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// to go sure that original cgCenterDiv does not appear in the background when loading
            }
            return;
        }

        var cgJsDataGidImageLength = Object.keys(cgJsData[gid].image).length;
        if(cgJsData[gid].vars.currentLook=='blog' && !isResizeBlogViewOnly && !isFirstScrollOrder && blogViewImagesLoadedCount){
            // load max 10 images if 10, or 20nth or so on come then break
            // order!=9 because then exactly 10 images loaded, otherwise if 10 images loaded will be last one not shown!
        //    console.log(blogViewImagesLoadedCount);
            //if(((blogViewImagesLoadedCount) % 10 === 0 && order!=0 && cgJsDataGidImageLength != 11)){// exception for 11, because then all images can be loaded, otherwise 11 is not shown, research why
            if(((blogViewImagesLoadedCount) % 10 === 0 && order>10 && cgJsDataGidImageLength != 21)){// if 21 then can be simply loaded
                cgJsData[gid].vars.blogViewImagesLoaded = true;
                cgJsData[gid].vars.blogViewImagesLoadedGid = gid;
                cgJsData[gid].vars.blogViewImagesLoadedLastOrder = order-1;// because was not processed, that why -1 !!!!!
                cgJsData[gid].vars.blogViewImagesLoopOneTimeLoaded = true;
                if(isFromTopScroll && order!=0){
                    cgJsData[gid].vars.cgLdsDualRingCGcenterDivHide.removeClass('cg_hide');
                }else{
                    cgJsData[gid].vars.cgLdsDualRingCGcenterDivLazyLoader.removeClass('cg_hide');
                }
                if(isBlogView){
                    cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// to go sure that original cgCenterDiv does not appear in the background when loading
                }
                return 'break';
            }
        }

        // from here on it must be loaded!!!!
        cgJsData[gid].vars.blogViewImagesLoadedLastOrder = order;

        var noSlideOut = false;

        var gidForCenterDivElements = gid;

        //console.log('order');
        //console.log(order);

        var firstKey = Object.keys(cgJsData[gid].image[order])[0];
        var realId = cgJsData[gid].image[order][firstKey]['id'];

        var isSlideOutAppend = false;

    //    console.log('orderProcessing');
    //    console.log(order);
   //     console.log('realId');
   //     console.log(realId);

        if(isBlogView){
            gidForCenterDivElements = gid+'-'+order;
            if(order+1==cgJsDataGidImageLength){
                cgJsData[gid].vars.blogViewImagesLoadedAllImages = true;
            }else{
                cgJsData[gid].vars.blogViewImagesLoadedAllImages = false;
            }
        }

        if(cgJsData[gid].options.general.FullSizeImageOutGallery==1 || cgJsData[gid].options.general.OnlyGalleryView==1){
            noSlideOut = true;
        }

        if(noSlideOut==false){
           // jQuery('html').addClass('cg_no_scroll');
        }

        // prüfen ob eine andere gallerie geöffnet ist falls mehrere shortcodes vorhanden
        if(cgJsClass.gallery.vars.openedGallery!=null){
            if(cgJsClass.gallery.vars.openedGallery!=gid){
              //  cgJsClass.gallery.views.close(cgJsClass.gallery.vars.openedGallery,true);
            }
        }

        cgJsClass.gallery.vars.openedGallery = gid;

        // braucht man zur Orientierung zwecks hash change
        cgJsClass.gallery.vars.showImageClicked = true;

        var sliderView = false;

        if(cgJsData[gid].vars.currentLook=='slider'){
            sliderView = true;
        }

        if(isBlogView){// trick for calculation!
            sliderView = true;
        }

        if(sliderView && !isBlogView){
            cgJsData[gid].vars.mainCGallery.addClass('cg_slider').removeClass('cg_hide');
        }else{
            cgJsData[gid].vars.mainCGallery.removeClass('cg_slider');
        }

        var windowHeight = jQuery(window).height();
     //   var windowWidth = jQuery(window).width();
        //console.trace();
        //debugger
        //var cgCenterDivWidth = cgJsData[gid].vars.widthmain;
        var cgCenterDivWidth = cgJsData[gid].vars.widthmainForCalculation;
        if(sliderView && cgJsData[gid].vars.widthmainForCalculation>cgJsClass.gallery.vars.maxWidthBlogView){
            cgCenterDivWidth = cgJsClass.gallery.vars.maxWidthBlogView;
        }

        var scalingMultiplicatorCenterDiv = 9;

        if(windowHeight<640){
            scalingMultiplicatorCenterDiv = 4;
        }else if(windowHeight<700){
            scalingMultiplicatorCenterDiv = 4.5;
        }else if(windowHeight<800){
            scalingMultiplicatorCenterDiv = 5;
        }else if(windowHeight<900){
            scalingMultiplicatorCenterDiv = 5.4;
        }else if(windowHeight<1000){
            scalingMultiplicatorCenterDiv = 5.9;
        }else if(windowHeight<1100){
            scalingMultiplicatorCenterDiv = 6.3;
        }else if(windowHeight<1200){
            scalingMultiplicatorCenterDiv = 6.7;
        }else{
            scalingMultiplicatorCenterDiv = 7.1;
            if(windowHeight>2000){// for very huge monitors
                scalingMultiplicatorCenterDiv = 9;
            }
        }

        var scalingMultiplicatorForDivImageParent = 2.5;

        if(cgCenterDivWidth>=400){
            scalingMultiplicatorForDivImageParent = 3
        }
        if(cgCenterDivWidth>=700){
            scalingMultiplicatorForDivImageParent = 4
        }
        if(cgCenterDivWidth>=800){
            scalingMultiplicatorForDivImageParent = 4.5
        }
        if(cgCenterDivWidth>=1000){
            scalingMultiplicatorForDivImageParent = 5
        }
        if(cgCenterDivWidth>=1200){
            scalingMultiplicatorForDivImageParent = 5.5
        }
        if(cgCenterDivWidth>=1400 && sliderView==false){
            scalingMultiplicatorForDivImageParent = 6
        }
        if(cgCenterDivWidth>=1600 && sliderView==false){
            scalingMultiplicatorForDivImageParent = 6.5
        }

        if(cgCenterDivWidth>=1800 && sliderView==false){
            scalingMultiplicatorForDivImageParent = 7
        }
        if(cgCenterDivWidth>=1900 && sliderView==false){
            scalingMultiplicatorForDivImageParent = 7
        }

        if(cgJsClass.gallery.vars.isMobile==true){
            if(screen.height >= screen.width){//vertical view
                scalingMultiplicatorForDivImageParent = 9;
            }else{
                scalingMultiplicatorForDivImageParent = 8.5;
            }
        }else if(sliderView && cgJsClass.gallery.vars.fullwindow){
            if(windowHeight<640){
                scalingMultiplicatorForDivImageParent = 4;
            }else if(windowHeight<700){
                scalingMultiplicatorForDivImageParent = 4.5;
            }else if(windowHeight<800){
                scalingMultiplicatorForDivImageParent = 5;
            }else if(windowHeight<900){
                scalingMultiplicatorForDivImageParent = 5.4;
            }else if(windowHeight<1000){
                scalingMultiplicatorForDivImageParent = 5.9;
            }else if(windowHeight<1100){
                scalingMultiplicatorForDivImageParent = 6.3;
            }else if(windowHeight<1200){
                scalingMultiplicatorForDivImageParent = 6.7;
            }else{
                scalingMultiplicatorForDivImageParent = 7.1;
                if(windowHeight>2000){// for very huge monitors
                    scalingMultiplicatorForDivImageParent = 7.3;
                }
            }
        }

/*         if(cgJsClass.gallery.vars.fullwindow){
             scalingMultiplicatorForDivImageParent = 7.5;
         }*/

/*        if(cgJsClass.gallery.vars.isMobile==true){
            scalingMultiplicatorCenterDiv = 9;
            scalingMultiplicatorForDivImageParent = 8;
            scalingMultiplicatorForDivImage = 7.8;
        }

        if(windowHeight>windowWidth){// dann verticale Ansicht!
            scalingMultiplicatorCenterDiv = 7;
            scalingMultiplicatorForDivImageParent = 4;
            scalingMultiplicatorForDivImage = 3.8;

            if(cgJsClass.gallery.vars.isMobile==true){
                scalingMultiplicatorCenterDiv = 7;
                scalingMultiplicatorForDivImageParent = 6;
                scalingMultiplicatorForDivImage = 5.8;
            }

        }*/

        if(cgJsClass.gallery.vars.fullwindow){

            var setHeightToMakeDivStable = windowHeight/10*scalingMultiplicatorCenterDiv;
            var cgCenterImageParentHeight = windowHeight/10*scalingMultiplicatorForDivImageParent;

        }else{
            var setHeightToMakeDivStable = windowHeight/10*scalingMultiplicatorCenterDiv;
            var cgCenterImageParentHeight = windowHeight/10*scalingMultiplicatorForDivImageParent;
        }

        // new since 28.09.2020
        if(true){
            setHeightToMakeDivStable = windowHeight;
            cgCenterImageParentHeight = windowHeight/5*4;
        }

        cgJsData[gid].vars.cgCenterImageParentHeight = cgCenterImageParentHeight;

        //console.log('cgCenterImageParentHeight')
        //console.log(cgCenterImageParentHeight)

        // height setzten damit es nicht springt, später wieder entfernen ganz unten
        //jQuery('#cgCenterDiv'+gidForCenterDivElements).height(setHeightToMakeDivStable);
        var cgCenterDiv = cgJsData[gid].vars.cgCenterDiv;
        var originalCgCenterDiv = cgCenterDiv;


        if(sliderView || !isBlogView){
            // remove cg_hide first
            cgCenterDiv.removeClass('cg_hide');

            // otherwise blink in not full window if slider view is activated
            cgCenterDiv.removeClass('cg_blog_view_visible');
        }else{
            cgCenterDiv.removeClass('cg_blog_view_visible');
        }

        if(isBlogView){
            cgCenterDiv.addClass('cg_hide_cg_center_div');// so for sure original center div will be hidden in any case! Otherwise might appear at the beginning as not recognized image, so it looks like one of images was duplicated. Extra special class cg_hide_cg_center_div will be used for this case. Because cg_hide might be removed in further process.
        }else{
            cgCenterDiv.removeClass('cg_hide_cg_center_div');
        }

        // can be removed here generallay otherwise might always appear as fade in
        cgCenterDiv.removeClass('cg_fade_in');

        if(cgJsData[gid].vars.currentLook=='slider'){
            cgCenterDiv.find('.cg-center-slider-position-info').text((parseInt(order)+1)+' '+cgJsClass.gallery.language[gid].of+' '+Object.keys(cgJsData[gid].image).length);
        }

        if(isBlogView){

            if(isResizeBlogViewOnly){
                //console.log('get per realId');
                cgCenterDiv = cgJsData[gid].cgCenterDivBlogObject[realId];
                cgJsData[gid].cgCenterDivBlogObjects.push(cgCenterDiv);
                originalCgCenterDiv.addClass('cg_hide_cg_center_div');// Do not remove!!! To go sure that div will be not displayed before blog view loader removed. Seems like removing from clone might also remove from original!!!!

            }else{

                var originalCgCenterDiv = cgCenterDiv;

                cgCenterDiv = cgCenterDiv.clone();

                cgCenterDiv.removeClass('cg_hide cg_hide_cg_center_div');// has to done additionally in case of blog view, because cgCenterDiv got class cg_hide at beginning of blog-logic.js
                originalCgCenterDiv.addClass('cg_hide_cg_center_div'); // Do not remove!!! To go sure that div will be not displayed before blog view loader removed. Seems like removing from clone might also remove from original!!!!

                if(BlogLookFullWindowInitiated){
                    cgCenterDiv.addClass('cg_visibility_hidden');//// Do not remove!!! For right scroll top required!!!! To go sure that div will be not displayed before blog view loader removed.
                }
                cgJsData[gid].cgCenterDivBlogObject[realId] = cgCenterDiv;
                cgJsData[gid].cgCenterDivBlogObjects.push(cgCenterDiv);
                if(!isFromTopScroll && fullWindowBlogLogicRealIdToShow){
                    cgCenterDiv.addClass('cg_visibility_hidden');
                }
            }

            //console.trace();
            cgCenterDiv.addClass('cgCenterDivForBlogView');
            cgCenterDiv.removeClass('cg_fade_in');

            cgCenterDiv.attr('data-cg-real-id',+realId);
            cgCenterDiv.find('#cgCenterImageFullwindow'+gid).attr('data-cg-real-id',+realId);

            if(order==0){
                //cgCenterDiv.addClass('cg_margin_top_0');
                cgCenterDiv.addClass('cg_border_top_unset_important');
                cgJsData[gid].vars.firstOrderRealIdBlogView = realId;
            }

            if(!isResizeBlogViewOnly){
                cgCenterDiv.attr('id',cgCenterDiv.attr('id')+'-'+order);
                cgCenterDiv.attr('data-cg-gid-with-order',gid+'-'+order);
                cgCenterDiv.attr('data-cg-order',order);
            }

            if(!isResizeBlogViewOnly){
                // modify id for every element
                cgCenterDiv.find('*').each(function (){
                    var $element = $(this);
                    if($element.attr('id')){
                         $element.attr('id',$element.attr('id')+'-'+order);
                    }
                });
            }

            cgCenterDiv.find('.cg-center-arrow').remove();

            // for blogView cloned cgCenterDiv has to insertAfter(scroll top) or append(scroll bottom)!!!!
            if(!isResizeBlogViewOnly){

                if(isFromTopScroll){
                    //console.log('prepend real order and real Id');
                //    console.log(order);
                //    console.log(realId);
                    cgCenterDiv.insertAfter(cgJsData[gid].vars.cgLdsDualRingCGcenterDivHide);
                }else{
                    cgJsData[gid].vars.mainCGallery.append(cgCenterDiv);
                }
                cgCenterDiv.addClass('cg_fade_in');
            }

      }

        cgCenterDiv.attr('data-cg-real-id',realId);
        cgCenterDiv.attr('data-cg-gid-for-center-div-elements',gidForCenterDivElements);

        if(sliderView && cgJsData[gid].vars.currentLook!='blog'){
            cgCenterDiv.find('#cgCenterGoUpButton'+gidForCenterDivElements).addClass('cg_hide');
        }else{
            if(cgJsData[gid].vars.currentLook=='blog'){
                if(order==0){// do not when first image at top in the moment
                    cgCenterDiv.find('#cgCenterGoUpButton'+gidForCenterDivElements).addClass('cg_hide');
                }else{
                    cgCenterDiv.find('#cgCenterGoUpButton'+gidForCenterDivElements).removeClass('cg_hide');
                }
            }else{
                // has to be always done because if switch to slider view it gets cg_hide!!!
                cgCenterDiv.find('#cgCenterGoUpButton'+gidForCenterDivElements).removeClass('cg_hide');
            }
        }

        if(cgJsData[gid].vars.centerWhite){
            cgCenterDiv.addClass('cg_center_white');
        }else{
            cgCenterDiv.addClass('cg_center_black');
        }

        if(cgJsData[gid].vars.currentLook=='slider'){
            cgJsData[gid].vars.mainCGdiv.addClass('cg-slider-view');
            cgCenterDiv.find('.cg-center-div-helper').addClass('cg-slider-view');
        }else{
            cgJsData[gid].vars.mainCGdiv.removeClass('cg-slider-view');
            cgCenterDiv.find('.cg-center-div-helper').removeClass('cg-slider-view');
        }

        if(cgJsData[gid].vars.currentLook!='slider'){
            cgCenterDiv.css('width',cgCenterDivWidth+'px');
        }

        if(sliderView){
            cgCenterDiv.css('width',cgCenterDivWidth+'px');
        }

        if(sliderView && cgJsClass.gallery.vars.fullwindow && !isBlogView){
            cgCenterDiv.addClass('cg_margin_bottom_0');
            cgJsData[gid].vars.mainCGdiv.addClass('cg_margin_bottom_0 cg_padding_bottom_0');
        }else{
            cgCenterDiv.removeClass('cg_margin_bottom_0');
            cgJsData[gid].vars.mainCGdiv.removeClass('cg_margin_bottom_0 cg_padding_bottom_0');
        }

        if(isBlogView){
            if(order+1==cgJsDataGidImageLength){
                //cgCenterDiv.addClass('cg_margin_bottom_0');
            }
        }


        if(!isResizeBlogViewOnly){

            if(cgJsData[gid].vars.translateX){

                cgCenterDiv.find('#cgCenterImageDiv'+gidForCenterDivElements).show();

                var minus = '';

                if(typeof direction == 'undefined'){
                    direction = 'right';
                }
                if(direction=='left'){
                    minus = '-';
                }
                cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).addClass('cg_hide cg_translateX').removeClass('cg_transition');
            }else{

                cgCenterDiv.find('#cgCenterImageDiv'+gidForCenterDivElements).show();
                cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).hide();
            }
            //cgCenterDiv.css('min-height',setHeightToMakeDivStable+'px');

        }


        if(!cgJsData[gid].vars.cgCenterDivLastHeight){
            cgCenterDiv.css('min-height',setHeightToMakeDivStable+'px');
            cgCenterDiv.css('height','unset');// important to unset height here, maybe was slider view before

            if(sliderView){
                cgCenterDiv.css('height',setHeightToMakeDivStable+'px');
            }
        }else{
            cgCenterDiv.css('min-height',''+String(cgJsData[gid].vars.cgCenterDivLastHeight)+'px');
            cgCenterDiv.css('height','unset');// important to unset height here, maybe was slider view before

            if(sliderView){
                cgCenterDiv.css('height',''+String(cgJsData[gid].vars.cgCenterDivLastHeight)+'px');
            }
        }

        var spaceForShowExif = 0;
        if(cgJsData[gid].options.pro.ShowExif==1){
            spaceForShowExif = 85;
            cgCenterImageParentHeight = cgCenterImageParentHeight+spaceForShowExif;
        }
        cgJsData[gid].vars.spaceForShowExif = spaceForShowExif;

        // since 19.09.2020 not anymore
        /*cgCenterDiv.find('#cgCenterImageParent'+gid).css({
            'min-height':cgCenterImageParentHeight+'px',
            'max-height':cgCenterImageParentHeight+'px',
            'height':cgCenterImageParentHeight+'px'
        });*/

        order = parseInt(order);

        if(cgJsClass.gallery.vars.openedGallery != gid && cgJsClass.gallery.vars.openedGallery!=null){
                cgJsClass.gallery.views.close(cgJsClass.gallery.vars.openedGallery,true);
        }

        cgJsClass.gallery.vars.openedGallery = gid;
        cgJsClass.gallery.vars.thereIsImageInfo = false;

        // pauschal schließen falls mehrere gallerien auf einer seite sind
/*        $('.cgCenterDiv').css({
            'display':'none',
            'width':''
        });*/

        // erstmal auf display none setzen um die höhe der images für offest genau berechnen zu können
      //  cgJsData[gid].vars.cgCenterDivAppearenceHelper.removeClass('cg_hide');

        if(!isBlogView){
            cgCenterDiv.find('.cg-center-image-div').hide();
        }

/*        cgCenterDiv.css({
            'display':'none',
            'margin-top': 'unset',
            'margin-bottom': 'unset'
        });*/

        // wichtig! display none!!! ansonsten kann insert an falscher stelle stattfinden!


        var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);

        var rowId = cgJsData[gid].image[order][firstKey]['rowid'];

        // var imageObject = cgJsData[gid].image[order][firstKey]['imageObject'];
        var imageObject = cgJsData[gid].imageObject[realId];

        if(sliderView && !isBlogView){

            for(var propertyName in cgJsData[gid].imageObject){
                if(!cgJsData[gid].imageObject.hasOwnProperty(propertyName)){
                    break;
                }
                cgJsData[gid].imageObject[propertyName].removeClass('cg_selected')
            }
            imageObject.addClass('cg_selected');

            //cgJsData[gid].vars.mainCGallery.find('.cg_position_hr_1, .cg_position_hr_2, .cg_position_hr_3').remove();
            //imageObject.append($(cgJsClass.gallery.vars.cg_position_hrs));

        }

        var ShowNickname = cgJsData[gid].options.pro.ShowNickname;
        var ShowProfileImage = cgJsData[gid].options.pro.ShowProfileImage;

        // remove here class so can be added new if required
        cgCenterDiv.removeClass('cg-center-div-alternative-file-type cg-center-div-alternative-file-type-audio cg-center-div-alternative-file-type-video');

        //var selectedFile = cgJsClass.gallery.views.singleViewFunctions.getSelectedFileInMultipleFiles(gid,realId);
        var selectedFile = cgJsData[gid].vars.rawData[realId];

        var ImgType = selectedFile.ImgType;
        var NamePic = selectedFile.NamePic;

/*        if(realId==847){
            debugger
        }*/

        var originalSource = cgJsClass.gallery.function.general.tools.checkSsl(cgJsData[gid].vars.rawData[realId]['guid']);

        var isAlternativeFileType = cgJsClass.gallery.function.general.tools.isAlternativeFileType(gid,realId,selectedFile);

        var $cgCenterImageParent = cgCenterDiv.find('#cgCenterImageParent'+gidForCenterDivElements);
        $cgCenterImageParent.removeClass('cg-center-image-parent-small-image');

        //if(!isResizeBlogViewOnly || !selectedFile.selectedOrder || selectedFile.selectedOrder==1){
        if(!isResizeBlogViewOnly){
            $cgCenterImageParent.removeClass('cg-center-image-parent-multiple-files-clicked');
        }

        // should be removed in any case
        $cgCenterImageParent.find('.cg-center-image-parent-multiple-files-nav').remove();

        if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){

            $cgCenterImageParent.addClass('cg-center-image-parent-multiple-files');

            if(!isResizeBlogViewOnly){
                cgCenterDiv.find('.cg-center-image-parent-multiple-files-nav').remove();
                var divString = '<div class="cg-center-image-parent-multiple-files-nav">';
                for(var rCount=1;rCount<=Object.keys(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed).length;rCount++){
                    if(rCount==selectedFile.selectedOrder){
                        divString += '<div class="cg-center-image-parent-multiple-files-nav-point cg-center-image-parent-multiple-files-nav-point-active" data-cg-order="'+rCount+'"></div>';
                    }else{
                        divString += '<div class="cg-center-image-parent-multiple-files-nav-point" data-cg-order="'+rCount+'"></div>';
                    }
                }
                divString += '</div>';
                $(divString).insertBefore(cgCenterDiv.find('.cg-center-image-rating-and-buttons-div'));
            }

            var heightToSet = 220;
            var highestHeight = 220;
            var widthHighestHeight = undefined;
            var heightImage = undefined;
            var widthImage = undefined;
            for(var multipleFilesOrder in cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){

                if(!cgJsData[gid].vars.rawData[realId].MultipleFilesParsed.hasOwnProperty(multipleFilesOrder)){
                    break;
                }

                // width compare for 90 or 270 rotated images

                if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].Height &&
                    (((cgJsData[gid].image[order][firstKey].rThumb=='90' || cgJsData[gid].image[order][firstKey].rThumb=='270') && (cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].Width>highestHeight)) ||
                    (cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].Height>highestHeight))// no rthumb check here, might be a video
                ){
                    if(cgJsData[gid].vars.rawData[realId]['rThumb']=='90' || cgJsData[gid].vars.rawData[realId]['rThumb']=='270'){
                        widthImage = cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].Height;
                        heightImage = cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].Width;
            //            selectedFile.Width = widthImage;
               //         selectedFile.Height = heightImage;
                    }else{
                        heightImage = cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].Height;
                        widthImage = cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].Width;
                    }
                    highestHeight = heightImage;
                    widthHighestHeight = widthImage;
                }
             }

            if(realId==866){
                //debugger
            }

            if(heightImage && highestHeight){
               if(highestHeight>(220+spaceForShowExif) && highestHeight<=cgCenterImageParentHeight){
                   heightToSet = highestHeight;
                }else{
                   if(highestHeight>cgCenterImageParentHeight){
                       var cgCenterImageParentWidth = cgCenterDivWidth-parseInt(cgCenterDiv.css('padding-right')); // 20 padding left and right
                       var widthCgCenterImageDiv = cgCenterImageParentHeight*widthHighestHeight/highestHeight;
                       if(widthCgCenterImageDiv>cgCenterImageParentWidth){
                           widthCgCenterImageDiv = cgCenterImageParentWidth;
                           heightToSet = widthCgCenterImageDiv*highestHeight/widthHighestHeight;
                       }else{
                           heightToSet = cgCenterImageParentHeight;
                       }
                   }
               }
/*                if(cgJsData[gid].options.pro.ShowExif==1){
                    var newHeightImage = cgCenterImageParentHeight-spaceForShowExif;
                }else{
                    var newHeightImage = cgCenterImageParentHeight;
                }
                var cgCenterImageParentWidth = cgCenterDivWidth-parseInt(cgCenterDiv.css('padding-right')); // 20 padding left and right
                var widthCgCenterImageDiv = newHeightImage*widthImage/heightImage;
                if(widthCgCenterImageDiv>cgCenterImageParentWidth){
                    widthCgCenterImageDiv = cgCenterImageParentWidth;
                    newHeightImage = widthCgCenterImageDiv*heightImage/widthImage;
                }*/
                }

            cgCenterImageParentHeight = heightToSet;
            cgJsData[gid].vars.cgCenterImageParentHeight = cgCenterImageParentHeight;

            //$cgCenterImageParent.addClass('cg-center-image-parent-multiple-files-clicked');

            var $cgCenterImageNextFile = $cgCenterImageParent.find('.cg-center-image-next-file');
            var $cgCenterImagePrevFile = $cgCenterImageParent.find('.cg-center-image-prev-file');

            $cgCenterImageNextFile.attr({
                'data-cg-real-id':realId,
                'data-cg-img-type':ImgType
            });

            $cgCenterImagePrevFile.attr({
                'data-cg-real-id':realId,
                'data-cg-img-type':ImgType
            });

            if(!isResizeBlogViewOnly){
                cgJsClass.gallery.views.singleViewFunctions.showNextPrevFileArrows(selectedFile.selectedOrder,gid,realId,$cgCenterImageNextFile,$cgCenterImagePrevFile);
            }

            $cgCenterImageParent.attr('data-cg-multiple-files-height-to-set',heightToSet);

            $cgCenterImageParent.css({
                'min-height': heightToSet+'px',
                'max-height': heightToSet+'px',
                'height': heightToSet+'px'
            });

        }else{
            //console.log('$cgCenterImageParent unset');
            cgCenterDiv.find('.cg-center-image-prev-file').addClass('cg_hide');
            cgCenterDiv.find('.cg-center-image-next-file').addClass('cg_hide');
            cgCenterDiv.find('.cg-center-image-parent-multiple-files-nav').remove();
            $cgCenterImageParent.removeClass('cg-center-image-parent-multiple-files');
            $cgCenterImageParent.removeClass('cg-center-image-parent-multiple-files-clicked');

            $cgCenterImageParent.css({
                'min-height':'unset',
                'max-height':'unset',
                'height':'unset'
            });
        }

/*        if(isAlternativeFileType){
            cgCenterDiv.addClass('cg-center-div-alternative-file-type');
            if(isAlternativeFileType=='audio') {
                cgCenterDiv.addClass('cg-center-div-alternative-file-type-audio');
            } else if(isAlternativeFileType=='video'){
                cgCenterDiv.removeClass('cg-center-div-alternative-file-type');
            }
        }*/

        // fblike extra append back wenn fblikeoutgallery on
        var FbLike = cgJsData[gid].options.general.FbLike;
        var FbLikeGallery = cgJsData[gid].options.general.FbLikeGallery;
        if(FbLike >=1 && FbLikeGallery>=1 && cgJsData[gid].vars.openedRealId>=1 && !isBlogView && !isAlternativeFileType){

            if(!cgJsData[gid].vars.isOnlyGalleryNoVoting ||
                (cgJsData[gid].vars.isOnlyGalleryNoVoting && cgJsData[gid].vars.RatingVisibleForGalleryNoVoting)){
                // clone append rating div
                //   var fbContent = cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForCenterDivElements).html();
                // fb like zurücksetzen in gallery view hier
                if(sliderView==true){
                    cgJsData[gid].imageObject[cgJsData[gid].vars.openedRealId].find('.cg_gallery_facebook_div').html(fbContent).addClass('cg_hide');
                }else{
                    cgJsData[gid].imageObject[cgJsData[gid].vars.openedRealId].find('.cg_gallery_facebook_div').html(fbContent).removeClass('cg_hide');
                }
            }

          //  jQuery('#cgFacebookGalleryDiv'+realId).html(fbContent);
         //   jQuery('#cgFacebookGalleryDiv'+realId).removeClass('cg_hide');

        }

        cgJsClass.gallery.vars.openedGalleryImageOrder = order;
        cgJsData[gid].vars.openedGalleryImageOrder = order;

        var cgRotationThumbNumber = cgJsData[gid].image[order][firstKey].rThumb;
        var $cgCenterImage = cgCenterDiv.find('.cg-center-image');
        $cgCenterImage.css('top','');// might be set because of multiple files
/*        if(realId==1265){
            //debugger
        }*/
        $cgCenterImage.removeClass('cg-center-image-alternative-file-type cg-center-image-alternative-file-type-audio cg_skeleton_loader');
        if($cgCenterImage.closest('.cg-center-image-download-link').length){
            $cgCenterImage.unwrap();
        }

         // because cgCenterDiv might be reused in sliderView
        if(sliderView){
            $cgCenterImage.removeClass('cg-center-image-pdf');
            $cgCenterImage.removeClass('cg-center-image-zip');
            $cgCenterImage.removeClass('cg-center-image-txt');
            $cgCenterImage.removeClass('cg-center-image-doc');
            $cgCenterImage.removeClass('cg-center-image-docx');
            $cgCenterImage.removeClass('cg-center-image-xls');
            $cgCenterImage.removeClass('cg-center-image-xlsx');
            $cgCenterImage.removeClass('cg-center-image-csv');
            $cgCenterImage.removeClass('cg-center-image-mp3');
            $cgCenterImage.removeClass('cg-center-image-m4a');
            $cgCenterImage.removeClass('cg-center-image-ogg');
            $cgCenterImage.removeClass('cg-center-image-wav');
            $cgCenterImage.removeClass('cg-center-image-mp4');
            $cgCenterImage.removeClass('cg-center-image-mov');
            $cgCenterImage.removeClass('cg-center-image-avi');
            $cgCenterImage.removeClass('cg-center-image-wmv');
            $cgCenterImage.removeClass('cg-center-image-webm');
            $cgCenterImage.removeClass('cg-center-image-ppt');
            $cgCenterImage.removeClass('cg-center-image-pptx');
            $cgCenterImage.find('.cg-center-image-name').remove();
            $cgCenterImage.find('.cg-center-image-audio').remove();
            $cgCenterImage.find('.cg-center-image-video').remove();
        }

        if(isAlternativeFileType){
            cgJsClass.gallery.views.singleViewFunctions.setAlternativeFileTypeOrVideo(gid,realId,$cgCenterImage,ImgType,originalSource,NamePic,isAlternativeFileType,cgCenterDiv,isResizeBlogViewOnly);
        }

        $cgCenterImage.attr('data-cg-real-id',realId);

        var cgCenterImageFullwindow = cgCenterDiv.find('#cgCenterImageFullwindow'+gidForCenterDivElements);

        if(isBlogView || sliderView){
            if(cgJsClass.gallery.vars.fullwindow){
                cgCenterImageFullwindow.attr('data-cg-tooltip',cgJsClass.gallery.language[gid].CloseView);
            }else{
                cgCenterImageFullwindow.attr('data-cg-tooltip',cgJsClass.gallery.language[gid].FullWindow);
            }
        }

        if(!isResizeBlogViewOnly){

            if(sliderView){
             //   cgCenterDiv.find('#cgCenterImageClose'+gidForCenterDivElements).addClass('cg_hide');
            }else{
               // cgCenterDiv.find('#cgCenterImageClose'+gidForCenterDivElements).removeClass('cg_hide');
            }

            if(cgJsData[gid].options.visual['EnableEmojis']!=1){
                cgCenterDiv.find('.cg-emojis-add').addClass('cg_hide');
            }

            // 25.04.2020 always hide this button now!!! Modern style
            cgCenterDiv.find('#cgCenterImageClose'+gidForCenterDivElements).addClass('cg_hide');

            if(cgJsClass.gallery.vars.fullwindow && cgJsData[gid].options.visual['ImageViewFullScreen']==1){
                cgCenterDiv.find('.cg-header-controls-show-only-full-window').removeClass('cg_hide');

                // somehow the full window needs to be closed then!
                //if(!cgJsData[gid].vars.mainCGdiv.find('.cg_header .cg-center-image-close-fullwindow').length){// check if close button available in header before hide
                cgCenterImageFullwindow.attr('data-cg-real-id',realId).removeClass('cg_hide');
                //}

            }else{
                cgCenterDiv.find('.cg-header-controls-show-only-full-window').addClass('cg_hide');
            }

            cgCenterDiv.attr('data-cg-cat-id',cgJsData[gid].image[order][firstKey]['Category']);
            cgCenterDiv.find('.cg-center-image-comments-div-enter').addClass('cg_hide');
            //if(cgJsData[gid].vars.currentLook=='blog'){
                cgCenterDiv.find('.cg-fullwindow-configuration-button').addClass('cg_hide_override');
                cgCenterDiv.find('.cg-gallery-upload').addClass('cg_hide_override');
                cgCenterDiv.find('.cg_switch_colors').addClass('cg_hide_override');
                cgCenterDiv.find('.cg-fullscreen-button').addClass('cg_hide_override');
                cgCenterDiv.find('.cg-inside-center-image-div').addClass('cg_hide_override');
                cgCenterDiv.find('.cg-center-go-up-button').addClass('cg_hide_override');
            //}
            //cgCenterDiv.find('.cg-center-image-comments-div-parent > .cg-center-image-comments-div-add-comment').hide().addClass('cg_hidden');
            cgCenterDiv.find('.cg-top-bottom-arrow').addClass('cg_hide');
            cgCenterDiv.find('#cgCenterImageCommentsDiv'+gidForCenterDivElements).addClass('cg_hide');
            cgCenterDiv.find('#cgCenterImageCommentsDivParentParent'+gidForCenterDivElements).addClass('cg_hide');
            cgCenterDiv.find('.cg-center-image-info-div-parent-padding').removeClass('cg-center-image-info-div-parent-padding');
            cgCenterDiv.find('.cg-center-image-info-info-separator').addClass('cg_hide');
           // cgCenterDiv.find('.cg-center-image-info-comments-separator').addClass('cg_hide');
            cgCenterDiv.find('.cg-center-image-comments-div-parent-parent').addClass('cg_hide');
            cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements).addClass('cg_hide').find('.cg-exif').addClass('cg_hide');
            cgCenterDiv.find('.cg-center-image-comments-div-show-more.cg-center-image-comments-div-show-more-info').attr('data-cg-tooltip',cgJsClass.gallery.language[gid].ShowMoreInfo).addClass('cg_hide');
            cgCenterDiv.find('.cg-center-image-comments-div-show-more.cg-center-image-comments-div-show-more-comments').attr('data-cg-tooltip',cgJsClass.gallery.language[gid].ShowMoreComments).addClass('cg_hide');
            cgCenterDiv.find('.cg-center-image-info-div-container').removeClass('cg-center-image-comments-div-show-more-available cg-center-image-show-more-expanded');
            cgCenterDiv.find('.cg-center-image-info-div-parent-parent').removeClass('cg-center-image-show-more-expanded');
            cgCenterDiv.find('.cg-center-image-comments-div-parent').removeClass('cg-center-image-comments-div-show-more-available cg-center-image-show-more-expanded');
            cgCenterDiv.find('.cg-center-image-comments-div-parent-parent').removeClass('cg-center-image-show-more-expanded');
            cgCenterDiv.find('.cg-center-image-comments-div-show-more').removeClass('cg-center-image-show-more-expanded cg_edit_started');

            if(!cgJsData[gid].vars.translateX){
                cgCenterDiv.find('.cg-center-image').hide();
            }

            cgCenterDiv.find('.cg-center-image').removeClass('cg_contain');
            cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForCenterDivElements).hide().removeClass('cg_hide');
            cgCenterDiv.find('#cgCenterImageRatingDiv'+gidForCenterDivElements).hide();
            $cgCenterImage.removeClass('cg180degree cg270degree cg90degree cg0degree');
            $cgCenterImage.find('.cg-center-image-rotated').hide();

            if(cgRotationThumbNumber=='180'){
                $cgCenterImage.find('.cg-center-image-rotated').addClass('cg180degree').removeClass('cg90degree cg270degree cg0degree').show();
            }
            else if(cgRotationThumbNumber=='270'){
                $cgCenterImage.find('.cg-center-image-rotated').addClass('cg270degree').removeClass('cg90degree cg180degree cg0degree').show();
            }
            else if(cgRotationThumbNumber=='90'){
                $cgCenterImage.find('.cg-center-image-rotated').addClass('cg90degree').removeClass('cg270degree cg180degree cg0degree').show();
            }

            if(cgJsData[gid].options.general.FullSize != '1'){
                cgCenterDiv.find('.cg-center-image-download').hide();
            }

        }


        // set single image view control buttons breaks

        var $cgCenterImageDivButtons = cgCenterDiv.find('#cgCenterImageDivButtons'+gidForCenterDivElements);
        $cgCenterImageDivButtons.removeClass('cg-center-image-div-buttons-first-break cg-center-image-div-buttons-second-break');

        if(ShowNickname==1 || ShowProfileImage==1){
            var $cgCenterShowNicknameParent = cgCenterDiv.find('#cgCenterShowNicknameParent'+gidForCenterDivElements);
            $cgCenterShowNicknameParent.removeClass('cg-center-image-div-buttons-second-break');
        }


       if(cgCenterDivWidth<700 && cgCenterDivWidth>450){
            $cgCenterImageDivButtons.addClass('cg-center-image-div-buttons-first-break');
        }else if(cgCenterDivWidth<=450){
            $cgCenterImageDivButtons.addClass('cg-center-image-div-buttons-second-break');
           if(ShowNickname==1 || ShowProfileImage==1){
               cgCenterDiv.find('#cgCenterShowNicknameParent'+gidForCenterDivElements).addClass('cg-center-image-div-buttons-second-break');
           }
        }

        // set single image view control buttons breaks --- END


        cgJsData[gid].vars.openedGalleryImageOrder = order;
        var galleryId = gid;
        var AllowRating = cgJsData[gid].options.general.AllowRating;
        var AllowComments = cgJsData[gid].options.general.AllowComments;

        if(!isResizeBlogViewOnly){

            cgCenterDiv.find('#cgCenterImageInfoDiv'+gidForCenterDivElements).empty();
            cgCenterDiv.find('#cgCenterImageCommentsDiv'+gidForCenterDivElements).empty();

            var fullImageDataToUse = {};

            fullImageDataToUse = cgJsClass.gallery.views.switchView.sortViewSlider(gid,fullImageDataToUse);

            if(order==0 && cgJsData[gid].vars.currentStep>1){

                //   var checkFirstCurrentStep = false;
                var imageObjectToCompare = undefined;
                var imageObjectLastPrevStep = undefined;

                for (var i = 0, len = cgJsData[gid].vars.imageDataLength; i < len; i++) {

                    /*
                                    if(checkFirstCurrentStep){
                                        imageObjectLastPrevStep = imageObjectToCompare;
                                        break;
                                    }
                    */

                    var firstKeyToCompare = Object.keys(fullImageDataToUse[i])[0];

                    if(fullImageDataToUse[i][firstKeyToCompare].rowid==rowId){
                        // checkFirstCurrentStep = true;
                        imageObjectLastPrevStep = imageObjectToCompare;
                        break;
                    }

                    imageObjectToCompare=fullImageDataToUse[i][firstKeyToCompare];

                }

                if(typeof imageObjectLastPrevStep != 'undefined'){

                    var prevRealId = imageObjectLastPrevStep.id;
                    var prevStepNumber = parseInt(cgJsData[gid].vars.currentStep);
                    prevStepNumber--;
                    cgCenterDiv.find('#cgCenterArrowLeft'+gidForCenterDivElements).removeClass('cg-center-arrow-left cg_center_pointer_event_none').addClass('cg-center-arrow-left-prev-step cg_further_images').attr({
                        'data-cg-step':prevStepNumber,
                        'data-cg-step-prev-real-id':prevRealId,
                        'data-cg-gid':gid,
                        'data-cg-tooltip':cgJsClass.gallery.language[gid].PreviousPage
                    });

                }else{
                    cgCenterDiv.find('#cgCenterArrowLeft'+gidForCenterDivElements).addClass('cg_center_pointer_event_none');
                }

            }
            else{
                cgCenterDiv.find('#cgCenterArrowLeft'+gidForCenterDivElements).removeClass('cg_center_pointer_event_none cg-center-arrow-left-prev-step cg_further_images')
                    .addClass('cg-center-arrow-left').removeAttr('data-cg-step data-cg-step-prev-real-id data-cg-step-next-real-id');// Pauschal die eventuell gesetzten Attribute für Pagination entfernen

                if(order==0){
                    cgCenterDiv.find('#cgCenterArrowLeft'+gidForCenterDivElements).addClass('cg_center_pointer_event_none');
                }
                else{
                    cgCenterDiv.find('#cgCenterArrowLeft'+gidForCenterDivElements).removeClass('cg_center_pointer_event_none');
                }

                cgCenterDiv.find('#cgCenterArrowLeft'+gidForCenterDivElements).attr({
                    'data-cg-tooltip':cgJsClass.gallery.language[gid].PreviousImage
                });

            }

            var orderCheck = order+1;

            if(cgJsData[gid].image.length==orderCheck && cgJsData[gid].vars.imageDataLength>PicsPerSite){

                var imageObjectNext = undefined;

                for (var i = 0, len = cgJsData[gid].vars.imageDataLength; i < len; i++) {

                    var firstKeyToCompare = Object.keys(fullImageDataToUse[i])[0];

                    if(fullImageDataToUse[i][firstKeyToCompare].rowid==rowId){

                        var iToCheck = i+1;

                        if(typeof fullImageDataToUse[iToCheck] != 'undefined'){

                            var firstKeyToCompare = Object.keys(fullImageDataToUse[iToCheck])[0];
                            imageObjectNext=fullImageDataToUse[iToCheck][firstKeyToCompare];

                        }

                        break;
                    }

                }


                if(typeof imageObjectNext != 'undefined'){
                    var nextRealId = imageObjectNext.id;
                    var nextStepNumber = parseInt(cgJsData[gid].vars.currentStep);
                    nextStepNumber++;
                    cgCenterDiv.find('#cgCenterArrowRight'+gidForCenterDivElements).removeClass('cg-center-arrow-right cg_center_pointer_event_none').addClass('cg-center-arrow-right-next-step cg_further_images').attr({
                        'data-cg-step':nextStepNumber,
                        'data-cg-step-next-real-id':nextRealId,
                        'data-cg-gid':gid,
                        'data-cg-tooltip':cgJsClass.gallery.language[gid].NextPage
                    });

                }else{
                    cgCenterDiv.find('#cgCenterArrowRight'+gidForCenterDivElements).addClass('cg_center_pointer_event_none');
                }

            }
            else{
                cgCenterDiv.find('#cgCenterArrowRight'+gidForCenterDivElements).removeClass('cg_center_pointer_event_none cg-center-arrow-right-next-step cg_further_images')
                    .addClass('cg-center-arrow-right').removeAttr('data-cg-step data-cg-step-prev-real-id data-cg-step-next-real-id');

                if(cgJsData[gid].image.length==orderCheck){
                    cgCenterDiv.find('#cgCenterArrowRight'+gidForCenterDivElements).addClass('cg_center_pointer_event_none');
                }
                else{
                    cgCenterDiv.find('#cgCenterArrowRight'+gidForCenterDivElements).removeClass('cg_center_pointer_event_none');
                }

                cgCenterDiv.find('#cgCenterArrowRight'+gidForCenterDivElements).attr({
                    'data-cg-tooltip':cgJsClass.gallery.language[gid].NextImage
                });

            }

        }

        var mainCGalleryWidth = cgCenterDiv.closest('#mainCGallery'+gid).width();

        var hundertPercentWidth = cgJsClass.gallery.resize.resizeCenter(cgCenterDiv,gid,mainCGalleryWidth,gidForCenterDivElements);

        if(!isResizeBlogViewOnly){
            if(hundertPercentWidth){
                cgCenterDiv.find('#cgCenterInfoDiv'+gidForCenterDivElements).addClass('cg_hide');
            }else{
                cgCenterDiv.find('#cgCenterInfoDiv'+gidForCenterDivElements).removeClass('cg_hide');
            }
        }

        if(cgJsData[gid].vars.isUserGallery && !isResizeBlogViewOnly){
            var $cg_delete_user_image = cgCenterDiv.find('.cg_delete_user_image').removeClass('cg_hide');
            if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
                $cg_delete_user_image.attr('data-cg-tooltip',cgJsClass.gallery.language[gid].DeleteImages);
            }else{
                $cg_delete_user_image.attr('data-cg-tooltip',cgJsClass.gallery.language[gid].DeleteImage);
            }
            $cg_delete_user_image.attr('data-cg-real-id',realId);
        }

        //cgJsClass.gallery.info.setDeleteImageIcon(realId,gid,gidForCenterDivElements,true);

        cgJsClass.gallery.resize.resizeInfoAndCommentAreas(cgCenterDiv,gid,mainCGalleryWidth,gidForCenterDivElements);

        // Code falls man auf das selbe Bild nochmal klickt soll centerDiv zugehen
        /*        if(cgJsClass.gallery.vars.openedGalleryImageOrder==order){
                    cgCenterDiv.css('display','none');
                    cgJsClass.gallery.vars.openedGalleryImageOrder = null;
                    $('#cgCenterOrientation').cgGoTo();
                    return;
                }else{
                    cgJsClass.gallery.vars.openedGalleryImageOrder = order;
                }*/


        cgCenterDiv.attr('data-cg-order',order);

        if(cgJsData[gid].vars.isUserGallery && !isResizeBlogViewOnly){
            cgCenterDiv.find('#cgCenterImageInfoDivParent'+gidForCenterDivElements).removeClass('cg_edit');
            cgCenterDiv.find('.cg_gallery_info_title').removeClass('cg_hide_till_hover ');
        }

        var mainObject = cgJsData[gid].image[order][firstKey];

        var realId = cgJsData[gid].image[order][firstKey]['id'];

        cgCenterDiv.find('.cg-center-image-close').attr('data-cg-actual-realId',realId);
        cgCenterDiv.find('.cg-center-arrow-left').attr('data-cg-actual-realId',realId);
        cgCenterDiv.find('.cg-center-arrow-right').attr('data-cg-actual-realId',realId);

        cgJsClass.gallery.vars.openedRealId = realId;
        cgJsData[gid].vars.openedRealId = realId;

        var FullSizeGallery = cgJsData[gid].options.general.FullSizeGallery;

        if(cgJsClass.gallery.vars.fullwindow && cgJsData[gid].options.visual['ImageViewFullScreen']==1){
            // 05.10.2020, do not remove this. Works right if full window has always to be available in single image view
            if(cgJsData[gid].vars.mainCGdiv.find('.cg_header .cg-center-image-close-fullwindow').length){// check if close button available in header before hide
                cgCenterImageFullwindow.attr('data-cg-real-id',realId).removeClass('cg_hide');
            }
        }else{
            // 05.10.2020, do not remove this. Works right if full window has always to be available in single image view
            if((cgJsData[gid].vars.galleryAlreadyFullWindow==true || (FullSizeGallery!=1 &&  cgJsData[gid].options.pro.SliderFullWindow!=1)) && !cgJsClass.gallery.vars.fullwindow){
                if(cgJsData[gid].vars.mainCGdiv.find('.cg_header .cg-center-image-close-fullwindow').length){// check if close button available in header before hide
                    cgCenterImageFullwindow.attr('data-cg-real-id',realId).addClass('cg_hide');
                }else{
                    if(cgJsData[gid].options.visual['ImageViewFullWindow']==1){
                        cgCenterImageFullwindow.attr('data-cg-real-id',realId).removeClass('cg_hide');
                    }else{
                        if(cgJsClass.gallery.vars.fullwindow){
                            cgCenterImageFullwindow.attr('data-cg-real-id',realId).removeClass('cg_hide');
                        }else{
                            cgCenterImageFullwindow.attr('data-cg-real-id',realId).addClass('cg_hide');
                        }
                    }
                }
            }else{
                if(cgJsData[gid].options.visual['ImageViewFullWindow']==1){
                    cgCenterImageFullwindow.attr('data-cg-real-id',realId).removeClass('cg_hide');
                }else{
                    if(cgJsClass.gallery.vars.fullwindow){
                        cgCenterImageFullwindow.attr('data-cg-real-id',realId).removeClass('cg_hide');
                    }else{
                        cgCenterImageFullwindow.attr('data-cg-real-id',realId).addClass('cg_hide');
                    }
                }
            }
        }


        if((cgJsData[gid].options.pro.SliderFullWindow==1 || cgJsData[gid].options.visual.BlogLookFullWindow==1) && cgJsClass.gallery.vars.fullwindow){
            cgCenterImageFullwindow.attr('data-cg-real-id',realId).removeClass('cg_hide');
        }

        if(
            (AllowRating>=1 && !cgJsData[gid].vars.isOnlyGalleryNoVoting && !isResizeBlogViewOnly) ||
            (AllowRating>=1 && cgJsData[gid].vars.isOnlyGalleryNoVoting && cgJsData[gid].vars.RatingVisibleForGalleryNoVoting && !isResizeBlogViewOnly)
        ){

            if(isBlogView){
                // comment set source is different, not here
                cgJsClass.gallery.dynamicOptions.setRatingAndComments(realId,order,false,gid);
            }else{
                    // clone append rating div
                    cgCenterDiv.find('#cgCenterImageRatingDiv'+gidForCenterDivElements).empty();
                    imageObject.find('.cg_gallery_rating_div').clone().appendTo(cgCenterDiv.find('#cgCenterImageRatingDiv'+gid)).find('.cg_gallery_rating_div_child').removeClass('cg_center').removeClass('cg_right');
                    cgCenterDiv.find('.cg_gallery_rating_div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                    cgCenterDiv.find('.cg_gallery_rating_div .cg_rate_star').removeClass('cg_rate_out_gallery_disallowed').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                    cgCenterDiv.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                    cgCenterDiv.find('.cg_gallery_rating_div_five_star_details').addClass('cg_hide');
                    cgCenterDiv.find('.cg_gallery_rating_div_star').attr('data-cg-tooltip',cgJsClass.gallery.language[gid].VoteNow);
            }

        }

        if(AllowComments>=1 && !isBlogView && !isResizeBlogViewOnly){

            // have to be done here before get comments data
            cgJsClass.gallery.views.singleViewFunctions.cloneCommentDiv(gid,realId,cgCenterDiv,imageObject,gidForCenterDivElements);

        }else if(AllowComments>=1 && isBlogView && !isResizeBlogViewOnly){

            // have to be done here before get comments data
            cgJsClass.gallery.views.singleViewFunctions.cloneCommentDiv(gid,realId,cgCenterDiv,imageObject,gidForCenterDivElements,isBlogView);

        }else{
            if(!isResizeBlogViewOnly){
                cgCenterDiv.find('#cgCenterImageCommentsDivParent'+gidForCenterDivElements+'').remove();
            }
        }

        if(FbLike>=1 && !isBlogView && !isResizeBlogViewOnly  && !isAlternativeFileType){

            if(
                !cgJsData[gid].vars.isOnlyGalleryNoVoting ||
                (cgJsData[gid].vars.isOnlyGalleryNoVoting && cgJsData[gid].vars.RatingVisibleForGalleryNoVoting)
            ){

                if(FbLikeGallery>=1 && isGalleryOpened !== true){
                    // clone append rating div
                    var fbContent = imageObject.find('.cg_gallery_facebook_div').html();
                    var $cgCenterImageFbLikeDiv = cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForCenterDivElements).empty().html(fbContent).show();
                    imageObject.find('#cgFacebookGalleryDiv'+realId).addClass('cg_hide');
                }else{
                    cgJsData[gid].imageObject[cgJsData[gid].vars.openedRealId].find('.cg_gallery_facebook_div').addClass('cg_hide');
                    var fbContent = cgJsClass.gallery.fbLike.createFbLike(realId,gid);
                    var $cgCenterImageFbLikeDiv = cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForCenterDivElements).empty().show().append(fbContent);
                }

                if(!cgJsData[gid].options.general.AllowRatingDynamic && cgJsData[gid].options.general.AllowRating!=2){
                    if($cgCenterImageFbLikeDiv){
                        cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForCenterDivElements).addClass('cg_margin_top_10');
                    }
                }

            }

        }else if(FbLike>=1 && isBlogView && !isResizeBlogViewOnly  && !isAlternativeFileType){

            if(
                !cgJsData[gid].vars.isOnlyGalleryNoVoting ||
                (cgJsData[gid].vars.isOnlyGalleryNoVoting  && cgJsData[gid].vars.RatingVisibleForGalleryNoVoting)
            ){
                var fbContent = cgJsClass.gallery.fbLike.createFbLike(realId,gid);
                var $cgCenterImageFbLikeDiv = cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForCenterDivElements).empty().show().append(fbContent);
            }

            if(!cgJsData[gid].options.general.AllowRatingDynamic && cgJsData[gid].options.general.AllowRating!=2){
                if($cgCenterImageFbLikeDiv){
                    cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForCenterDivElements).addClass('cg_margin_top_10');
                }
            }

        }

        var nickname = '';
        if(cgJsData[gid].vars.rawData[realId]['WpUserId']){
            if(cgJsClass.gallery.vars.nicknames[cgJsData[gid].vars.rawData[realId]['WpUserId']]){
                nickname = cgJsClass.gallery.vars.nicknames[cgJsData[gid].vars.rawData[realId]['WpUserId']];
            }
        }

        if(ShowNickname==1 && nickname){
            cgCenterDiv.find('#cgCenterImageDivButtonsBorder'+gidForCenterDivElements).removeClass('cg_hide');
            cgCenterDiv.find('#cgCenterShowNicknameParent'+gidForCenterDivElements).removeClass('cg_hide').css({
                'height':'auto',
                'visibility':'visible'
            });

            cgCenterDiv.find('#cgCenterShowNicknameText'+gidForCenterDivElements).text(nickname);
        }else{
            if(ShowNickname==1){
                cgCenterDiv.find('#cgCenterImageDivButtonsBorder'+gidForCenterDivElements).addClass('cg_hide');
                cgCenterDiv.find('#cgCenterShowNicknameParent'+gidForCenterDivElements).addClass('cg_hide');
            }
        }

        var profileImage = '';
        if(cgJsData[gid].vars.rawData[realId]['WpUserId']){
            if(cgJsClass.gallery.vars.profileImages[cgJsData[gid].vars.rawData[realId]['WpUserId']]){
                profileImage = cgJsClass.gallery.vars.profileImages[cgJsData[gid].vars.rawData[realId]['WpUserId']];
            }
        }

        if(ShowProfileImage==1 && profileImage){
            cgCenterDiv.find('#cgCenterImageDivButtonsBorder'+gidForCenterDivElements).removeClass('cg_hide');
            cgCenterDiv.find('#cgCenterShowNicknameParent'+gidForCenterDivElements).removeClass('cg_hide').css({
                'height':'auto',
                'visibility':'visible'
            });
            cgCenterDiv.find('#cgCenterShowNicknameAvatar'+gidForCenterDivElements).addClass('cg_hide');
            cgCenterDiv.find('#cgCenterShowProfileImage'+gidForCenterDivElements).css('background-image','url('+profileImage+')').removeClass('cg_hide');
            cgCenterDiv.find('#cgCenterShowNicknameText'+gidForCenterDivElements).css('margin-top','7px').addClass('cg-center-show-profile-image-full');
        }else{
            if(ShowProfileImage==1 && ShowNickname!=1){
                cgCenterDiv.find('#cgCenterImageDivButtonsBorder'+gidForCenterDivElements).addClass('cg_hide');
                cgCenterDiv.find('#cgCenterShowNicknameParent'+gidForCenterDivElements).addClass('cg_hide');
            }
        }


        if(cgJsData[gid].options.visual.OriginalSourceLinkInSlider == '1'){

            if(cgCenterDiv.find('.cg-center-image-download').parent().is('a')){
                cgCenterDiv.find('.cg-center-image-download').unwrap();
            }

            if(cgJsClass.gallery.vars.isInternetExplorer){
                cgCenterDiv.find('.cg-center-image-download').wrap( "<a href='"+originalSource+"' class='cg-center-image-download-link' target='_blank'></a>" );
            }else{
                cgCenterDiv.find('.cg-center-image-download').wrap( "<a download='"+cgJsData[gid].vars.rawData[realId]['NamePic']+'.'+cgJsData[gid].vars.rawData[realId].ImgType+"'  href='"+originalSource+"' class='cg-center-image-download-link' target='_blank'></a>" );
            }

            cgCenterDiv.find('.cg-center-image-download').removeClass('cg_hide');
        }

        if(cgJsData[gid].options.pro.GalleryUpload == '1' && !cgJsData[gid].vars.isOnlyGalleryWinner){
            cgCenterDiv.find('.cg-gallery-upload').show();
        }

        if(cgJsData[gid].options.visual.CopyImageLink == '1'){
            cgCenterDiv.find('.cg-image-image-href-to-copy').attr('data-cg-real-id',realId).show();
        }

        if(cgJsData[gid].options.visual.CopyOriginalFileLink == '1'){
            cgCenterDiv.find('.cg-copy-original-file-link').attr({'data-cg-gid':gid,'data-cg-real-id':realId}).removeClass('cg_hide');
        }

        if(cgJsData[gid].options.visual.ForwardOriginalFile == '1'){
            cgCenterDiv.find('.cg-forward-original-file').wrap( "<a href='"+originalSource+"' target='_blank'></a>" ).removeClass('cg_hide');
        }

        cgCenterDiv.find('.cg-center-image-div-buttons-second-controls > *:visible:last').css('margin-right',0);

        if(!isBlogView){
            var imageObjectOuterWidth = imageObject.outerWidth();
            var offsetLeftClickedImage = imageObject.get(0).offsetLeft;// so ist schneller
        }else{
            offsetLeftClickedImage = 0;
        }

        var firstImage = false;
        if(offsetLeftClickedImage==0){
            firstImage=true;
        }

        var addDistancePics = true;

        if(firstImage){addDistancePics=false}

        var widthOrientation;

        if(cgJsData[gid].vars.currentLook=='row'){

            if(addDistancePics){
                var positionLeftOrientation = imageObject.position().left+parseInt(cgJsData[gid].options.visual.RowViewSpaceWidth);
            }else{
                var positionLeftOrientation = imageObject.position().left;
            }

            widthOrientation = imageObjectOuterWidth;

        }

        if(cgJsData[gid].vars.currentLook=='height'){

            if(addDistancePics){
                var positionLeftOrientation = imageObject.position().left+parseInt(cgJsData[gid].options.visual.HeightViewSpaceWidth);
            }else{
                var positionLeftOrientation = imageObject.position().left;
            }

            widthOrientation = imageObjectOuterWidth;
        }

        if(cgJsData[gid].vars.currentLook=='thumb'){

            positionLeftOrientation = cgJsClass.gallery.views.singleView.positionLeftOrientationThumbLook(gid,imageObject,addDistancePics,sliderView);

            widthOrientation = imageObjectOuterWidth;
        }

        if(!sliderView){
            cgCenterDiv.find('#cgCenterOrientation'+gidForCenterDivElements).width(widthOrientation);
            cgCenterDiv.find('#cgCenterOrientation'+gidForCenterDivElements).css('margin-left',positionLeftOrientation+'px');
            cgCenterDiv.find('#cgCenterOrientation'+gidForCenterDivElements).removeClass('cg_hide');
        }else{
            cgCenterDiv.find('#cgCenterOrientation'+gidForCenterDivElements).addClass('cg_hide');
        }


        if(realId==845){
            //debugger
        }

        if(!isAlternativeFileType){
            cgJsClass.gallery.views.singleViewFunctions.setImageWidthHeight(
                realId,
                gid,
                gidForCenterDivElements,
                selectedFile,
                sliderView,
                spaceForShowExif,
                cgCenterImageParentHeight,
                cgRotationThumbNumber,
                cgCenterDiv,
                $cgCenterImage,
                minus,
                isResizeBlogViewOnly
            );
        }

        if(ImgType=='mp4' || ImgType=='avi' || ImgType=='webm'  || ImgType=='wmv'|| ImgType=='mov'){
            cgJsClass.gallery.views.singleViewFunctions.setVideoWidthAndHeight($cgCenterImage,cgCenterDiv,originalSource);
        }

        if(!isResizeBlogViewOnly){

            if(sliderView){

                $("#mainCGallery"+gidForCenterDivElements).append(cgCenterDiv);

                if(FbLike>=1  && !isAlternativeFileType){

                    if(
                        !cgJsData[gid].vars.isOnlyGalleryNoVoting ||
                        (cgJsData[gid].vars.isOnlyGalleryNoVoting  && cgJsData[gid].vars.RatingVisibleForGalleryNoVoting)
                    ){
                        if(FbLikeGallery>=1){
                        }else{
                            cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForCenterDivElements).show();
                        }
                    }

                }
                if(
                    AllowRating>=1 && !cgJsData[gid].vars.isOnlyGalleryNoVoting ||
                    (AllowRating>=1 && cgJsData[gid].vars.isOnlyGalleryNoVoting && cgJsData[gid].vars.RatingVisibleForGalleryNoVoting)
                ){
                    cgCenterDiv.find('#cgCenterImageRatingDiv'+gidForCenterDivElements).show();
                }

            }else if(isBlogView){

                cgJsData[gid].vars.mainCGallery.append(cgCenterDiv);

            }
            else{

                var isLastRow = cgJsClass.gallery.views.singleViewFunctions.slideOutAppend(gid,order,realId,firstKey,isGalleryOpened,offsetLeftClickedImage,imageObject,cgCenterDiv,gidForCenterDivElements,isAlternativeFileType);
                isSlideOutAppend = true;

            }

            //if(set == true){
            if(cgJsData[gid].vars.currentLook=='thumb'){

                if(cgJsData[gid].vars.thumbViewWidthFromLastImageInRow && cgJsData[gid].vars.currentLook!='slider'){
                    cgCenterDiv.css('width',cgJsData[gid].vars.thumbViewWidthFromLastImageInRow+'px');
                }

            }

            // GET JSON AND IMAGE INFO DATA HERE (before 18.0.0)
           // cgJsClass.gallery.views.singleViewFunctions.showExif(gid,realId,cgCenterDiv,gidForCenterDivElements);
            cgJsClass.gallery.views.singleViewFunctions.showExifData(gid,realId,cgCenterDiv,gidForCenterDivElements);

            cgJsClass.gallery.info.checkInfoSingleImageView(realId,gid,order,isBlogView,gidForCenterDivElements);

            if(AllowComments>=1){// only get comments data if there are comments
                if(cgJsData[gid].rateAndCommentNumbers[realId]){// only get comments data if there are comments
                    if(cgJsData[gid].rateAndCommentNumbers[realId].CountC){// only get comments data if there are comments
                        cgJsClass.gallery.comment.setCommentsSingleImageView(realId,gid,cgCenterDiv,imageObject,gidForCenterDivElements);
                    }
                }
            }

            // GET JSON AND IMAGE INFO DATA HERE --- END

            // IMPORTANT!!!! Display table have to be set, othervwise overflow visible for cgCenterDiv will not work
            if(!sliderView){
                cgCenterDiv.css({
                    'display': 'table'
                });
            }else{
                /*            if(isGalleryOpened!==true && isGalleryOpenedSliderLook!==true){

                                cgCenterDiv.css({
                                    'display': 'table'
                                });
                            }*/
                cgCenterDiv.css({
                    'display': 'block'
                });

                cgJsClass.gallery.views.singleViewFunctions.showCGcenterDivAfterGalleryLoad(gid,cgCenterDiv.closest('#mainCGallery'+gid),gidForCenterDivElements);

            }

            if(cgJsData[gid].vars.translateX){
                cgCenterDiv.find('#cgCenterInfoDiv'+gidForCenterDivElements).removeClass('cg_hide');
                if(cgJsData[gid].vars.currentLook=='slider'){
                    cgCenterDiv.find('#cgCenterImageDiv'+gidForCenterDivElements).show();
                }
                cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).removeClass('cg_hide');
                setTimeout(function () {
                    cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).addClass('cg_transition');
                },100);
            }else{

                /*            cgCenterDiv.find('#cgCenterImageDiv'+gidForCenterDivElements).slideDown(700,function () {
                                if(hundertPercentWidth){
                                    cgCenterDiv.find('#cgCenterInfoDiv'+gidForCenterDivElements).slideDown(300);
                                }
                            });*/
                cgCenterDiv.find('#cgCenterInfoDiv'+gidForCenterDivElements).removeClass('cg_hide');
                cgCenterDiv.find('#cgCenterImageDiv'+gidForCenterDivElements).show();

                // setTimeout(function () {

                // cgCenterDiv.find('#cgCenterImage'+gid).hide().removeClass('cg_hide').slideDown(700);
                cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).hide().slideDown(500);
                //  },700);

            }

        }


        if(cgJsData[gid].vars.isUserGallery && !cgJsData[gid].vars.isUserGalleryAndHasFieldsToEdit){
            cgCenterDiv.find('#cgCenterImageInfoEditIconContainer'+gidForCenterDivElements).addClass('cg_hide');
        }

        // hide if no comments allowed and no info
        if(!cgCenterDiv.find('#cgCenterInfoDiv'+gidForCenterDivElements+' .cg-center-image-info-div').length && cgJsData[gid].options.general.AllowComments!=1 && cgJsData[gid].options.general.AllowComments!=2){
            cgCenterDiv.find('#cgCenterInfoDiv'+gidForCenterDivElements).addClass('cg_hide');
        }

        cgCenterDiv.css('min-height','unset');

        if(sliderView){
            cgCenterDiv.css('height','unset');
        }

        if(!isBlogView && !isResizeBlogViewOnly){
            cgJsClass.gallery.views.singleView.createImageUrl(gid,realId);

            cgJsClass.gallery.vars.dom.html.addClass('cg_scroll_behaviour_initial');
            cgJsClass.gallery.vars.dom.body.addClass('cg_scroll_behaviour_initial');
       //     if(isSlideOutAppend && !cgJsData[gid].vars.translateX){

    //        } else{
                cgJsClass.gallery.views.singleView.goToLocation(gid,realId,isGalleryOpened,isGalleryOpenedSliderLook,windowHeight,sliderView,cgCenterDiv);
       //     }
            cgJsClass.gallery.vars.dom.html.removeClass('cg_scroll_behaviour_initial');
            cgJsClass.gallery.vars.dom.body.removeClass('cg_scroll_behaviour_initial');
        }

        if(cgJsClass.gallery.vars.fullwindow && !isResizeBlogViewOnly){// have to be done for all in full window, blog, slide out and slider
            cgJsClass.gallery.views.fullwindow.checkAndHideFullWindowConfigurationButton(gid,cgCenterDiv);
        }

        if(!isResizeBlogViewOnly){

            //$('html, body').animate({scrollTop:800}, 500);
            // höhe mit timeout wieder entfernen wenn info geladen wurde
            setTimeout(function () {

                // ansonsten wird height aus cgJsClass.gallery.views.setInfoSingleImageView gemacht
                if(cgJsClass.gallery.vars.thereIsImageInfo==false){

                    //jQuery('#cgCenterDiv'+gidForCenterDivElements).height(setHeightToMakeDivStable);
                    //var heightToSet = jQuery('#cgCenterImage'+gidForCenterDivElements).height()+80;
                    //  var heightToAnimate = jQuery('#cgCenterOrientation'+gidForCenterDivElements).height()+jQuery('#cgCenterDivHelper'+gidForCenterDivElements).height();
                    //jQuery('#cgCenterDiv'+gidForCenterDivElements).css('min-height','unset');
                    //   jQuery('#cgCenterDiv'+gidForCenterDivElements).animate({height: ''+heightToAnimate+'px'},'fast');
                }

                if(openComment){
                    jQuery('html, body').animate({
                        scrollTop: cgCenterDiv.find('#cgCenterImageCommentsDivEnter'+gidForCenterDivElements).offset().top - 80+'px'
                    }, 'fast');
                }

                if(cgJsData[gid].vars.mainCGdiv.is(':visible')){
                    cgJsData[gid].vars.mainCGdiv.find('.cg-lds-dual-ring-div').addClass('cg_hide');
                }

                cgCenterDiv.find('.cg_gallery_rating_div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                cgCenterDiv.find('.cg_gallery_rating_div .cg_gallery_rating_div_star').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                cgCenterDiv.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');

                cgCenterDiv.find('.cg_gallery_comments_div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                cgCenterDiv.find('.cg_gallery_comments_div .cg_gallery_comments_div_icon').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                cgCenterDiv.find('.cg_gallery_comments_div .cg_gallery_comments_div_count').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                if(!isBlogView){
                    cgJsClass.gallery.views.cloneFurtherImagesStep(gid);
                }
            },1000);
        }

        // reset this parameter!!!!
        cgJsClass.gallery.vars.backButtonClicked = false;

        // Damit die Breite sich wirklich anpasst beim erstmaligen reingehen in full window view

        if(cgJsClass.gallery.vars.fullwindow && cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].vars.currentLook!='slider' && !isResizeBlogViewOnly){

            setTimeout(function () {

                if(cgJsData[gid].vars.thumbViewWidthFromLastImageInRow){

                    positionLeftOrientation = cgJsClass.gallery.views.singleView.positionLeftOrientationThumbLook(gid,imageObject,addDistancePics,sliderView);

                    cgCenterDiv.css('width',cgJsData[gid].vars.thumbViewWidthFromLastImageInRow+'px');
                    cgCenterDiv.find('#cgCenterOrientation'+gidForCenterDivElements).css('margin-left',positionLeftOrientation+'px');

                }

            },100);

        }

        // 05.10.2020 correction because of some margin to bottom of info content in gallery image not required in the moment
        if((cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90') && cgJsData[gid].vars.currentLook=='thumb' && !sliderView){

            // required, otherwise some kind of CSS browser jumping cg_gallery_info bug
            if(imageObject && !sliderView && cgJsData[gid].vars.currentLook=='thumb'){
                imageObject.find('figure').hide();
                setTimeout(function (){
                    imageObject.find('figure').show();
                },10);
            }
        }

        cgJsData[gid].vars.cgCenterDivLastHeight = cgCenterDiv.outerHeight()+parseInt(cgCenterDiv.css('padding-top'))+parseInt(cgCenterDiv.css('padding-bottom'));

        cgCenterDiv.css('min-height',''+String(cgJsData[gid].vars.cgCenterDivLastHeight)+'px');

        if(sliderView){
            cgCenterDiv.css('height',''+String(cgJsData[gid].vars.cgCenterDivLastHeight)+'px');
        }

        if(sliderView && cgJsClass.gallery.vars.fullwindow){
            var restHeight = windowHeight - (cgJsData[gid].vars.mainCGdiv.find('#mainCGslider'+gid).height()+65+cgJsData[gid].vars.cgCenterDivLastHeight);
            if(restHeight>0){
                cgJsData[gid].vars.cgCenterDivLastHeight = cgJsData[gid].vars.cgCenterDivLastHeight + restHeight;
                cgCenterDiv.css('height',''+String(cgJsData[gid].vars.cgCenterDivLastHeight)+'px');
            }
        }

        if(!isResizeBlogViewOnly){
            cgJsClass.gallery.views.singleView.checkIfImageExists(cgCenterDiv, gid,realId);
        }

        // to go sure that it never appear in not full window!
        if(!cgJsClass.gallery.vars.fullwindow){
            //cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');
        }

        if(cgJsClass.gallery.vars.isMobile){
            cgCenterDiv.find('#cgCenterImageFullScreenButton'+gidForCenterDivElements).addClass('cg_hide');
        }else{
            if(cgJsClass.gallery.vars.fullscreen){
                cgCenterDiv.find('#cgCenterImageFullScreenButton'+gidForCenterDivElements).addClass('cg_hide');
            }else{
                if(cgJsData[gid].options.visual['ImageViewFullScreen']!=1){
                    cgCenterDiv.find('#cgCenterImageFullScreenButton'+gidForCenterDivElements).addClass('cg_hide');
                }else if(cgJsClass.gallery.vars.fullwindow && cgJsData[gid].options.visual['ImageViewFullScreen']==1){
                    cgCenterDiv.find('#cgCenterImageFullScreenButton'+gidForCenterDivElements).removeClass('cg_hide');
                }else{
                    if(cgJsClass.gallery.vars.isMobile){
                        cgCenterDiv.find('#cgCenterImageFullScreenButton'+gidForCenterDivElements).addClass('cg_hide');
                    }
                }
            }
        }

        if(cgJsData[gid].vars.mainCGallery.hasClass('cg_called_from_upload')){
            // do not remove cg_hide
            cgJsData[gid].vars.mainCGallery.removeClass('cg_hide cg_called_from_upload').addClass('cg_fade_in');
        }

        if(isBlogView && cgJsClass.gallery.vars.fullwindow){
            cgCenterDiv.css('height','unset');
            cgCenterDiv.css('min-height','unset');
        }else if(isResizeBlogViewOnly || sliderView){
            cgCenterDiv.css('height','unset');
            cgCenterDiv.css('min-height','unset');
        }

        if(isSlideOutAppend && !cgJsData[gid].vars.translateX && cgJsClass.gallery.vars.fullwindow){// was done for right appearence without jumping for slideTransition slideDown
            if(isSlideOutAppend && isLastRow && !cgJsData[gid].vars.translateX){// was done for right appearence without jumping for slideTransition slideDown
                setTimeout(function () {
                    cgCenterDiv.removeClass('cg_min_height_1000');
                    cgCenterDiv.css('min-height','unset');
                },400);
            }else{
                cgCenterDiv.removeClass('cg_min_height_1000');
                cgCenterDiv.css('min-height','unset');
            }
        }

        if(isBlogView){
            cgJsData[gid].vars.cgCenterDiv.addClass('cg_hide_cg_center_div');// Do not remove!!! To go sure that div will be not displayed before blog view loader removed.
        }

     },
    checkIfImageExists: function($cgCenterDiv, gid,realId){

        setTimeout(function () {
            if($cgCenterDiv.is(':visible') && realId==cgJsData[gid].vars.openedRealId){
                cgJsClass.gallery.function.general.tools.checkError($cgCenterDiv,gid,realId);
            }
        },3000);

    },
    positionLeftOrientationThumbLook: function(gid,imageObject,addDistancePics,sliderView){

        var distancePics = parseInt(cgJsData[gid].options.general.DistancePics);

        if(imageObject.position().left<=30){
            distancePics = 0;
        }

        if(sliderView===true){
            distancePics = 0;
        }

        var positionLeftOrientation;

        if(addDistancePics){
            // *2 borderwidth wegen der art des borders weil auf cg_append
            positionLeftOrientation = imageObject.position().left+parseInt(cgJsData[gid].options.visual.ThumbViewBorderWidth)+distancePics;
        }else{
            positionLeftOrientation = imageObject.position().left+parseInt(cgJsData[gid].options.visual.ThumbViewBorderWidth);
        }

        return positionLeftOrientation;

    },
    openAgain: function (gid,order) {

        var firstKey = Object.keys(cgJsData[gid].image[order])[0];
        var realId = cgJsData[gid].image[order][firstKey]['id'];
        jQuery('#cg_show'+realId).find('.cg_append').click();

        cgJsClass.gallery.vars.fullscreenStartOpenImage = true;


    },
    goToLocation: function (gid,realId,isGalleryOpened,isGalleryOpenedSliderLook,windowHeight,sliderView,cgCenterDiv){

        cgJsData[gid].vars.cgLdsDualRingMainCGdivHide.removeClass('cg_margin_top_0').addClass('cg_hide');

        var distanceTop = 40;
        if(sliderView===true){
            distanceTop = 120;
            if(windowHeight<800){
                distanceTop = 0;
            }
        }

        var noSlideOut = false;

        if(cgJsData[gid].options.general.FullSizeImageOutGallery==1 || cgJsData[gid].options.general.OnlyGalleryView==1){
            noSlideOut = true;
        }

        if(cgJsClass.gallery.vars.isMobile==true){
         //   window.location.href = '#cgCenterOrientation'+gid;

            if(isGalleryOpened===true){

                if(cgJsData[gid].vars.currentLook!='slider' || (cgJsData[gid].vars.currentLook=='slider' && isGalleryOpened)){

                    if(sliderView && isGalleryOpenedSliderLook){
                        setTimeout(function () {
                            if(cgJsData[gid].options.pro.SliderFullWindow!=1){
                                if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_gallery_rating_div_five_star_details_is_opened')){
                                    cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
                                }
                            }
                        },600);
                        return;
                    }

                    if(cgJsClass.gallery.vars.fullwindow==false){
                      //  jQuery('#mainCGdiv'+gid).find('.cg-lds-dual-ring-div').removeClass('cg_hide').addClass('cg_fade_in_loader');
                    }

                    if(noSlideOut==false){
                      //  jQuery('html').addClass('cg_no_scroll');
                    }

                    setTimeout(function () {

                        cgJsClass.gallery.vars.dom.html.animate({
                            scrollTop: cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId).offset().top - distanceTop+'px'
                        }, 'fast', function () {
                        });


                        setTimeout(function () {
                            if(cgJsData[gid].options.pro.SliderFullWindow!=1){
                                if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_gallery_rating_div_five_star_details_is_opened')){
                                    cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
                                }
                            }
                        },600);

                    },1500);
                }


            }else{

/*                if(cgJsData[gid].options.general.SliderLook!=1){
                    document.getElementById('cgCenterOrientation'+gid).scrollIntoView();
                }
                if(cgJsData[gid].options.general.SliderLook==1 && isGalleryOpened){
                    document.getElementById('cgCenterOrientation'+gid).scrollIntoView();
                }*/

                if(cgJsClass.gallery.vars.isMobile==true && cgJsData[gid].vars.currentLook!='slider'){

                    if(screen.height >= screen.width){//vertical view
                        cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId+'[data-cg-gid="'+gid+'"]').get(0).scrollIntoView();
                    }else{//horizontal view
                        jQuery('#cgCenterImageDiv'+gid).get(0).scrollIntoView();
                    }

                }else{

                    if(sliderView===true && isGalleryOpenedSliderLook!==true){
                        cgJsClass.gallery.vars.dom.html.animate({
                            scrollTop: cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId).offset().top - distanceTop+'px'
                        }, 'fast', function () {
                        });
                    }else{
                        if(isGalleryOpenedSliderLook!==true){
                            // have to check out gid also if user and normal gallery are on same site
                            cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId+'[data-cg-gid="'+gid+'"]').get(0).scrollIntoView();
                        }
                    }

                }

                if(cgJsData[gid].options.pro.SliderFullWindow!=1){
                    if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_gallery_rating_div_five_star_details_is_opened')){
                        cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
                    }
                }

            }

            setTimeout(function () {
                if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_gallery_rating_div_five_star_details_is_opened')){
                    cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
                }
                cgJsClass.gallery.vars.dom.body.removeClass('cg_body_overflow_hidden');
            },300);

            //   window.location.replace(location.href+'#cgCenterOrientation'+gid);
        }else{
/*            setTimeout(function(){
                location.href = '#cgShowPositionHelper'+realId;
            },0)*/
         //   location.href = '#cgShowPositionHelper'+realId;

            if(isGalleryOpened===true || (sliderView && isGalleryOpened)){

                if(isGalleryOpened===true){


                    if(sliderView && isGalleryOpenedSliderLook){
                        setTimeout(function () {
                            if(cgJsData[gid].options.pro.SliderFullWindow!=1){
                                if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_gallery_rating_div_five_star_details_is_opened')){
                                    cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
                                }
                            }
                        },600);
                        return;
                    }

                    if(cgJsClass.gallery.vars.fullwindow==false){
                  //      jQuery('#mainCGdiv'+gid).find('.cg-lds-dual-ring-div').removeClass('cg_hide').addClass('cg_fade_in_loader');
                    }

                    if(noSlideOut==false){
                    //    jQuery('html').addClass('cg_no_scroll');
                    }

                    if(cgJsClass.gallery.vars.fullwindow && cgJsClass.gallery.function.general.tools.isFullSizeSlideOutStartNormally(gid)){

                        setTimeout(function () {

                            cgJsData[gid].vars.mainCGdivHelperParent.animate({
                                scrollTop: cgCenterDiv.position().top+30+'px'
                            }, 'fast', function () {
                                // jQuery('#mainCGdiv'+gid).find('.cg-lds-dual-ring-div').addClass('cg_hide').removeClass('cg_fade_in_loader');
                            });

                        },0);

                    }else{

                        setTimeout(function () {

                            cgJsClass.gallery.vars.dom.html.animate({
                                scrollTop: cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId).offset().top - distanceTop+'px'
                            }, 'fast', function () {
                                // jQuery('#mainCGdiv'+gid).find('.cg-lds-dual-ring-div').addClass('cg_hide').removeClass('cg_fade_in_loader');
                            });

                            setTimeout(function () {
                                if(cgJsData[gid].options.pro.SliderFullWindow!=1){
                                    if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_gallery_rating_div_five_star_details_is_opened')){
                                        cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
                                    }
                                }
                            },600);

                        },0);

                    }

                }

            }else{

/*                if(cgJsData[gid].options.general.SliderLook!=1){
                    document.getElementById('cgShowPositionHelper'+realId).scrollIntoView();
                }
                if(cgJsData[gid].options.general.SliderLook==1 && isGalleryOpened){
                    document.getElementById('cgShowPositionHelper'+realId).scrollIntoView();
                }*/

                  //  document.getElementById('cgShowPositionHelper'+realId).scrollIntoView();

                //eventuelle Korrektur so möglich
/*                jQuery('#cg_append'+realId).css('top',jQuery('#cg_append'+realId).position().top*-1);
                jQuery('#cgGalleryInfo'+realId).css('bottom',jQuery('#cg_append'+realId).position().top);*/

                if(cgJsClass.gallery.vars.isMobile==true){

                    if(screen.height >= screen.width){//vertical view
                        cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId+'[data-cg-gid="'+gid+'"]').get(0).scrollIntoView();
                    }else{//horizontal view
                        jQuery('#cgCenterImageDiv'+gid).get(0).scrollIntoView();
                    }

                }else{

                    // FullSizeImageOutGallery OnlyGalleryView might cause if switch from thumb look to slider look
                    if(sliderView===true && isGalleryOpenedSliderLook!==true && cgJsData[gid].options.general.FullSizeImageOutGallery!=1 && cgJsData[gid].options.general.OnlyGalleryView!=1){
                        //if(jQuery(document).height()-(cgJsData[gid].vars.cgCenterDiv.offset().top+cgJsData[gid].vars.cgCenterDiv.height())>300){// otherwise would always jump a bit if at bottom of the page!
                        if(jQuery(window).scrollTop()+100<cgJsData[gid].vars.mainCGdiv.find('#mainCGslider'+gid).offset().top){// new since 19.06.2020
                            cgJsClass.gallery.vars.dom.html.animate({
                                scrollTop: cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId).offset().top - distanceTop+'px'
                            }, 'fast', function () {
                            });
                        }
                    }else{
                        if(isGalleryOpenedSliderLook!==true){
                            if(sliderView===true && (cgJsData[gid].options.general.FullSizeImageOutGallery==1 || cgJsData[gid].options.general.OnlyGalleryView==1)){
                                // no return here because of bottom processing!
                            }else{
                                // have to check out gid also if user and normal gallery are on same site
                                if(cgJsClass.gallery.vars.isFromFullWindowAndDataCgRealIdHasToBeOpened){
                                    setTimeout(function (){// the do it with timeout, because normal gallery has to load
                                        cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId+'[data-cg-gid="'+gid+'"]').get(0).scrollIntoView();
                                        cgJsClass.gallery.vars.isFromFullWindowAndDataCgRealIdHasToBeOpened = false;
                                    },1000);
                                }else{
                                    cgJsData[gid].vars.mainCGallery.find('#cgShowPositionHelper'+realId+'[data-cg-gid="'+gid+'"]').get(0).scrollIntoView();
                                }
                            }
                        }
                    }

                    if(cgJsData[gid].options.pro.SliderFullWindow!=1){
                        if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_gallery_rating_div_five_star_details_is_opened')){
                            cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
                        }
                    }

                }



            }

            //   window.location.replace(location.href+'#cgShowPositionHelper'+realId);
        }

    },
    createImageUrl: function (gid,realId,isJustReturn) {

        cgJsData[gid].vars.openedRealId = realId;

        if(cgJsData[gid].vars.currentLook=='slider'){
            //return;
        }

        if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
            var imageTitle = cgJsData[gid].vars.rawDataPreProcessed[realId]['post_title'];
        }else{
            var imageTitle = cgJsData[gid].vars.rawData[realId]['post_title'];
        }

        var imageHref = '!gallery/'+gid+'/file/'+realId+'/'+imageTitle;
        var newUrlForHistory = location.protocol + '//' + location.host + location.pathname+location.search+'#'+imageHref;
        //window.location.replace(newUrlForHistory);

        if(isJustReturn){
            return newUrlForHistory;
        }else{

            if (location.href.indexOf('#!gallery') > -1) {// just replace state for going back to gallery start when clicking back
                history.replaceState({}, '', newUrlForHistory);
            }else{// add new state for going back to gallery start when clicking back
                cgJsClass.gallery.vars.isHashJustChangedNewLogic = true;
           //     if(cgJsClass.gallery.vars.isHashAlreadyCreatedOneTimeForThisPage){
        //            history.replaceState({}, '', newUrlForHistory);
              //  }else{
                    window.location.href = newUrlForHistory;
                    //cgJsClass.gallery.vars.isHashAlreadyCreatedOneTimeForThisPage = true;
          //      }
            }
            //window.location.href = newUrlForHistory;
        }

    }
};