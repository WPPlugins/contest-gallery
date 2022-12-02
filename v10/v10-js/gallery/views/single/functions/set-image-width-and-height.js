cgJsClass.gallery.views.singleViewFunctions.setImageWidthHeight = function(
    realId,
    gid,
    gidForCenterDivElements,
    selectedFile,
    sliderView,
    spaceForShowExif,
    cgCenterImageParentHeight,
    cgRotationThumbNumber,
    $cgCenterDiv,
    $cgCenterImage,
    minus,
    isResizeBlogViewOnly,
    isFromClickNextPrevFile
){

    if(!cgRotationThumbNumber){// to go sure that it is 0 then and not undefined
        cgRotationThumbNumber = 0;
    }

/*   if(isFromClickNextPrevFile){
        debugger
    }*/

    // unset all at the beginning
    $cgCenterImage.removeAttr('style');

    var $cgCenterImageParent;

    if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
        var $cgCenterImageParent = $cgCenterImage.closest('.cg-center-image-parent');
        if(isFromClickNextPrevFile){
            $cgCenterImage.css('top','');
            /*                if(realId==1265){
                                //debugger
                            }*/
           // if(!isResizeBlogViewOnly){
                $cgCenterImageParent.addClass('cg-center-image-parent-multiple-files-clicked');
                $cgCenterImageParent.removeClass('cg-center-image-parent-small-image');
            //    }
        }
    }

    if(isFromClickNextPrevFile){
        if($cgCenterImage.parent().is('a')){
            $cgCenterImage.unwrap();
        }
        $cgCenterImage.find('.cg-center-image-video,.cg-center-image-audio,.cg-center-image-name').remove();
        $cgCenterImage.find('.cg-center-image-rotated').addClass('cg_hide');
        $cgCenterDiv.removeClass('cg-center-div-alternative-file-type cg-center-div-alternative-file-type-audio cg-center-div-alternative-file-type-video');
        $cgCenterImage.removeClass('cg-center-image-alternative-file-type cg-center-image-alternative-file-type-audio cg-center-image-alternative-file-type-video');
        cgJsClass.gallery.upload.vars.allowedFileEndings.forEach(function (value){
            $cgCenterImage.removeClass('cg-center-image-'+value);
        })
    }

    /*        if(isFromClickNextPrevFile){
                $cgCenterImage.removeClass('cg_transition');
            }*/

    /*
            if(isFromClickNextPrevFile){
                $cgCenterImage.removeClass('cg_translateX');
            }else{
                if(cgJsData[gid].vars.translateX){
                    $cgCenterImage.addClass('cg_translateX');
                }
            }
    */

    if(cgJsData[gid].vars.widthmainForCalculation>cgJsClass.gallery.vars.maxWidthBlogView){
        var cgCenterDivWidth = cgJsClass.gallery.vars.maxWidthBlogView;
    }else{
        var cgCenterDivWidth = cgJsData[gid].vars.widthmainForCalculation;
    }

    var widthImage = selectedFile['Width'];
    var heightImage = selectedFile['Height'];

    if(cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90'){
        widthImage = selectedFile['Height'];
        heightImage = selectedFile['Width'];
    }

    var heightImageToSet;
    var newHeightImage = cgCenterImageParentHeight;
    var widthCgCenterImageDiv;

/*    if(realId==1265){
        debugger
    }

    if(realId==1267){
        debugger
    }*/

    widthCgCenterImageDiv = newHeightImage*widthImage/heightImage;

    var cgCenterImageParentWidth = cgCenterDivWidth-parseInt($cgCenterDiv.css('padding-right'))*2; // 20 padding left and right

    var maxCenterImageWidth = 1260;

    if(sliderView){
        maxCenterImageWidth = cgJsClass.gallery.vars.maxImageWidth + 60;
    }

    if(cgCenterImageParentWidth>maxCenterImageWidth){
        cgCenterImageParentWidth = maxCenterImageWidth;
    }

    // für verticale hohe Bilder
    if(widthCgCenterImageDiv>cgCenterImageParentWidth){
        widthCgCenterImageDiv = cgCenterImageParentWidth;
        newHeightImage = widthCgCenterImageDiv*heightImage/widthImage;
    }

    // margin cgCenterImage to cgCenterImageParent ausrechnen
    var cgCenterImageMargin = (cgCenterImageParentHeight-newHeightImage)/2;
    if(cgCenterImageMargin>=40){
        cgCenterImageMargin = cgCenterImageMargin-20;
    }

    // since 19.09.2020 not anymore
    //  $cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).css('margin-top',cgCenterImageMargin+'px');


    // thumbnail_size_w, medium_size_w and large_size_w calculation will be done in init-gallery-getjson imageDataPreProcess with calculateSizeImageDataPreProcess function

    var sizeWidth = 0;
/*
    if(realId==1265){
        debugger
    }

    if(realId==1267){
        debugger
    }*/


    if(cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90'){

        // !IMPORTANT Always image large to go sure when rotated!!! Otherwsise could be looking washed because low resolution.
        //if(widthCgCenterImageDiv<parseInt(cgJsData[gid].vars.rawData[realId]['thumbnail_size_w'])){var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(mainObject['large']);}
        //else if(widthCgCenterImageDiv<parseInt(cgJsData[gid].vars.rawData[realId]['medium_size_w'])){var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(mainObject['large']);}
        // update since 2021-04-02 always large at least for single view will be taken
        if(widthCgCenterImageDiv<parseInt(cgJsClass.gallery.vars.large_size_w)){
            var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(selectedFile['large']);
            if(cgJsClass.gallery.vars.large_size_w){
                sizeWidth = parseInt(cgJsClass.gallery.vars.large_size_w);
            }
        }
        else{
            var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(selectedFile['full']);
            if(cgJsClass.gallery.vars.large_size_w){
                sizeWidth = parseInt(cgJsClass.gallery.vars.large_size_w);
            }
        }

    }else{

        //if(widthCgCenterImageDiv<parseInt(cgJsData[gid].vars.rawData[realId]['thumbnail_size_w'])){var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(mainObject['thumbnail']);}
        //else if(widthCgCenterImageDiv<parseInt(cgJsData[gid].vars.rawData[realId]['medium_size_w'])){var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(mainObject['medium']);}
        // update since 2021-04-02 always large at least for single view will be taken
        if(widthCgCenterImageDiv<parseInt(cgJsClass.gallery.vars.large_size_w)){
            var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(selectedFile['large']);
            if(cgJsClass.gallery.vars.large_size_w){
                sizeWidth = parseInt(cgJsClass.gallery.vars.large_size_w);
            }
        }
        else{
            var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(selectedFile['full']);
            if(cgJsClass.gallery.vars.large_size_w){
                sizeWidth = parseInt(cgJsClass.gallery.vars.large_size_w);
            }
        }

    }

    $cgCenterImage.attr('data-cg-size-width',sizeWidth);

    // $cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).hide();

    // !IMPORTANT Do not remove
    if(cgJsData[gid].vars.translateX){
        $cgCenterDiv.find('#cgCenterImageDiv'+gidForCenterDivElements).show();
    }else{
        if(cgJsData[gid].vars.currentLook!='blog'){
            $cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).hide();
        }
    }

    var isBackgroundUrlNormal = false;
    var isBackgroundUrlRotated = false;

    if(typeof cgJsData[gid].vars.rawData[realId]['imgSrcOriginalWidth']!='undefined'){
        if(cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90'){
            isBackgroundUrlRotated = true;
            $cgCenterImage.css({
                'background' : 'unset',
                'max-width' : widthCgCenterImageDiv+'px',
                'max-height' : newHeightImage+'px'
            });
            var $cgCenterImageRotated = $cgCenterImage.find('.cg-center-image-rotated');
            $cgCenterImageRotated.css({
                //    'background': 'url("'+backGroundUrl+'") no-repeat center center',
                'max-width' : newHeightImage+'px',
                'max-height': widthCgCenterImageDiv+'px'
            });
        }else{
            isBackgroundUrlNormal = true;
            $cgCenterImage.css({
                //   'background':'url("'+backGroundUrl+'") no-repeat center center',
                'max-width' : cgJsData[gid].vars.rawData[realId]['Width']+'px',
                'max-height' : cgJsData[gid].vars.rawData[realId]['Height']+'px'
            });
        }
    }else{
        if(cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90'){
            isBackgroundUrlRotated = true;
            $cgCenterImage.css({
                'background' : 'transparent',
                'max-width' : 'none',
                'max-height' : 'none'
            })
            var $cgCenterImageRotated = $cgCenterImage.find('.cg-center-image-rotated');
            $cgCenterImageRotated.css({
                //     'background': 'url("'+backGroundUrl+'") no-repeat center center',
                'max-width' : 'none',
                'max-height' : 'none'
            });
        }else{
            isBackgroundUrlNormal = true;
            $cgCenterImage.css({
                //  'background':'url("'+backGroundUrl+'") no-repeat center center',
                'max-width' : 'none',
                'max-height' : 'none'
            });
        }
    }

    $cgCenterImage.attr('data-cg-image-src-onload',backGroundUrl);

    if(isBackgroundUrlNormal){
        cgJsClass.gallery.function.general.tools.appendImageOnLoadSingleView($cgCenterImage,backGroundUrl,realId,gid,isFromClickNextPrevFile);
    }else if(isBackgroundUrlRotated){

        $cgCenterImageRotated.removeClass('cg_hide');

        if(cgRotationThumbNumber=='180'){
            $cgCenterImageRotated.addClass('cg180degree').removeClass('cg90degree cg270degree cg0degree').show();
        }
        else if(cgRotationThumbNumber=='270'){
            $cgCenterImageRotated.addClass('cg270degree').removeClass('cg90degree cg180degree cg0degree').show();
        }
        else if(cgRotationThumbNumber=='90'){
            $cgCenterImageRotated.addClass('cg90degree').removeClass('cg270degree cg180degree cg0degree').show();
        }
        cgJsClass.gallery.function.general.tools.appendImageOnLoadSingleViewRotated($cgCenterImageRotated,backGroundUrl,realId,gid,isFromClickNextPrevFile);
    }

    // For small images extra condition
    if(
        ((cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90') && (cgJsData[gid].vars.rawData[realId]['Width']<newHeightImage)) ||
        ((cgRotationThumbNumber=='0' || cgRotationThumbNumber=='180') && (cgJsData[gid].vars.rawData[realId]['Height']<newHeightImage))){

        if(cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90'){
            $cgCenterImage.height(cgJsData[gid].vars.rawData[realId]['Height']).width(cgJsData[gid].vars.rawData[realId]['Width']).find('.cg-center-image-rotated').height(cgJsData[gid].vars.rawData[realId]['Width']).width(cgJsData[gid].vars.rawData[realId]['Height']);
            heightImageToSet = cgJsData[gid].vars.rawData[realId]['Width'];
        }else if(cgRotationThumbNumber=='180') {
            $cgCenterImage.height(cgJsData[gid].vars.rawData[realId]['Height']).width(cgJsData[gid].vars.rawData[realId]['Width']).find('.cg-center-image-rotated').height('100%').width('100%');
            heightImageToSet = cgJsData[gid].vars.rawData[realId]['Height'];
        }
        else {
            $cgCenterImage.height(cgJsData[gid].vars.rawData[realId]['Height']).width(cgJsData[gid].vars.rawData[realId]['Width']);
            heightImageToSet = cgJsData[gid].vars.rawData[realId]['Height'];
        }
        // data-cg-new-height-image has to be set, then only way to get precise height in show exif data
        $cgCenterImage.attr('data-cg-new-height-image',heightImageToSet);

        // dann ein sehr kleines Bild. Margin top muss geändert werden
        // margin cgCenterImage to cgCenterImageParent ausrechnen

        var cgCenterImageMargin = (cgCenterImageParentHeight-cgJsData[gid].vars.rawData[realId]['Height'])/2;
        if(cgCenterImageMargin>=40){
            cgCenterImageMargin = cgCenterImageMargin-20;
        }

        // since 19.09.2020 not anymore
        //  $cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).css('margin-top',cgCenterImageMargin+'px');

        $cgCenterDiv.css({
            'min-height':'unset',
            'height':'auto'
        });

        if(cgJsData[gid].vars.translateX){
            var widthCgCenterImageDivTransform = cgJsData[gid].vars.rawData[realId]['Width']+65;
            $cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).css({
                'webkit-transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)',
                '-moz-transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)',
                '-ms-transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)',
                '-o-transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)',
                'transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)'
            });
        }
    }else{

        if(cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90'){
            $cgCenterImage.height(newHeightImage).width(widthCgCenterImageDiv).find('.cg-center-image-rotated').height(widthCgCenterImageDiv).width(newHeightImage);
            heightImageToSet = widthCgCenterImageDiv;
        }else if(cgRotationThumbNumber=='180') {
            $cgCenterImage.height(newHeightImage).width(widthCgCenterImageDiv).find('.cg-center-image-rotated').height('100%').width('100%');
            heightImageToSet = newHeightImage;
        }
        else{
            $cgCenterImage.height(newHeightImage).width(widthCgCenterImageDiv);
            heightImageToSet = newHeightImage;
        }

        // data-cg-new-height-image has to be set, then only way to get precise height in show exif data
        $cgCenterImage.attr('data-cg-new-height-image',heightImageToSet);


        //     $cgCenterDiv.height(newHeightForCenter);

        if(cgJsData[gid].vars.translateX){
            var widthCgCenterImageDivTransform = widthCgCenterImageDiv+65;
            $cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements).css({
                'webkit-transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)',
                '-moz-transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)',
                '-ms-transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)',
                '-o-transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)',
                'transform':'translateX('+minus+''+widthCgCenterImageDivTransform+'px)'
            });
        }
    }


    if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed && !isFromClickNextPrevFile){
        if(isResizeBlogViewOnly && cgJsData[gid].vars.rawData[realId].MultipleFilesParsed && cgJsData[gid].vars.rawData[realId].selectedOrder>=2){
            // do not set top
        }else{
            if(isResizeBlogViewOnly && $cgCenterImageParent.hasClass('cg-center-image-parent-multiple-files-clicked')){
                // do not set top
            }else{
                var top = ($cgCenterImageParent.height()-newHeightImage)/2;
                if(top>0){
                    $cgCenterImage.css('top',top+'px');
/*                    if(sliderView){
                        $cgCenterDiv.find('.cg-center-div-helper .cg-center-arrow cg-center-arrow-left').css('top',top+'px');
                        $cgCenterDiv.find('.cg-center-div-helper .cg-center-arrow cg-center-arrow-right').css('top',top+'px');
                    }*/
                }
            }
            /*                if(realId==1265){
                                //console.trace();
                               // debugger
                            }*/
        }
    }

    if(heightImageToSet<220){
        if(jQuery(window).width()>800){
            if(!$cgCenterImageParent){
                $cgCenterImageParent = $cgCenterDiv.find('.cg-center-image-parent');
            }
            $cgCenterImageParent.addClass('cg-center-image-parent-small-image');
            $cgCenterImage.css('top','unset');
        }
    }

    if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed && isFromClickNextPrevFile){

        var imgSrcOriginal = cgJsClass.gallery.function.general.tools.checkSsl(cgJsData[gid].vars.rawData[realId].full);

        if(cgJsData[gid].vars.currentLook=='slider' && cgJsData[gid].options.visual['SliderThumbNav']==1){

            var $cg_show = cgJsData[gid].vars.mainCGslider.find('#cg_show'+realId);
            var cg_append_file_type = '';
            var imgType = cgJsData[gid].vars.rawData[realId].ImgType;
            var cgImageThumbRotation = "cg"+cgJsData[gid].vars.rawData[realId].rThumb+"degree";

            var isAlternativeFileType = cgJsClass.gallery.function.general.tools.isAlternativeFileType(gid,realId);

            if(isAlternativeFileType){
                cg_append_file_type = 'cg_append_alternative_file_type cg_append_'+imgType;
            }

            var rotatedStyle = '';
            var cg_append_hundert_percent_class = 'cg_append_hundert_percent';

            if(cgJsData[gid].vars.rawData[realId].rThumb=='90' || cgJsData[gid].vars.rawData[realId].rThumb=='270'){
                rotatedStyle = 'style="width:66.66%;height:150%;"';
                cg_append_hundert_percent_class = '';
            }

            var $imageObject = jQuery('<figure class="cg_figure"><div id="cg_append'+realId+'" class="cg_append '+cg_append_hundert_percent_class+' '+cg_append_file_type+' '+cgImageThumbRotation+'" '+rotatedStyle+'></div><figcaption class="cg_figcaption"></figcaption></figure>');
            $cg_show.find('>figure,>video').remove();
            $cg_show.prepend($imageObject);

            var imgSrcLarge = cgJsClass.gallery.function.general.tools.checkSsl(cgJsData[gid].vars.rawData[realId].large);
            var imgSrc = imgSrcLarge;

            if(cgJsData[gid].vars.rawData[realId].rThumb=='270' || cgJsData[gid].vars.rawData[realId].rThumb=='90'){
                cgJsClass.gallery.function.general.tools.appendImageOnLoadGallery($cg_show,$cg_show.find('.cg_append'),imgSrcLarge,realId,gid,isFromClickNextPrevFile);
            }else{
                cgJsClass.gallery.function.general.tools.appendImageOnLoadGallery($cg_show,$cg_show.find('.cg_append'),imgSrc,realId,gid,isFromClickNextPrevFile);
            }
        }

        if(isFromClickNextPrevFile){
            cgJsClass.gallery.views.singleViewFunctions.setDownloadLink(gid,realId,$cgCenterDiv,imgSrcOriginal);
        }





    }

}