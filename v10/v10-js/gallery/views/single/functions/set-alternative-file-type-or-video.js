cgJsClass.gallery.views.singleViewFunctions.setAlternativeFileTypeOrVideo = function(gid,realId,$cgCenterImage,ImgType,originalSource,NamePic,isAlternativeFileType,$cgCenterDiv,isResizeBlogViewOnly,isFromClickNextPrevFile){

    if(realId==847){
        //debugger
    }

    var $cgCenterImageParent = $cgCenterDiv.find('.cg-center-image-parent');

    if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
        $cgCenterImageParent.addClass('cg-center-image-parent-multiple-files-clicked');// simply use the 50% y translate always
        if(isFromClickNextPrevFile){
            $cgCenterImage.css('top','');
            /*                if(realId==1265){
                                //debugger
                            }*/
            //    if(!isResizeBlogViewOnly){
            $cgCenterImageParent.addClass('cg-center-image-parent-multiple-files-clicked');
            //   }
        }
    }

    if(isFromClickNextPrevFile){
        $cgCenterImage.css('background','');
        $cgCenterImage.find('.cg-center-image-video,.cg-center-image-audio,.cg-center-image-name').remove();
        $cgCenterDiv.removeClass('cg-center-div-alternative-file-type cg-center-div-alternative-file-type-audio cg-center-div-alternative-file-type-video');
        $cgCenterImage.removeClass('cg-center-image-alternative-file-type cg-center-image-alternative-file-type-audio cg-center-image-alternative-file-type-video');
        cgJsClass.gallery.upload.vars.allowedFileEndings.forEach(function (value){
            $cgCenterImage.removeClass('cg-center-image-'+value);
        });
    }

    if(isAlternativeFileType){
        $cgCenterDiv.addClass('cg-center-div-alternative-file-type');
        if(isAlternativeFileType=='audio') {
            $cgCenterDiv.addClass('cg-center-div-alternative-file-type-audio');
        } else if(isAlternativeFileType=='video') {
            $cgCenterDiv.removeClass('cg-center-div-alternative-file-type');
        }
        $cgCenterImage.find('.cg-center-image-rotated').css('background','');
    }

    // might already have background before, not use unset, use empty to remove!
    $cgCenterImage.css('background','').removeClass('cg_skeleton_loader');
    var $cgCenterImageRotated = $cgCenterImage.find('.cg-center-image-rotated');
    if($cgCenterImageRotated.length){$cgCenterImageRotated.addClass('cg_hide').removeClass('cg_skeleton_loader');}
    if(isAlternativeFileType!='video'){
        $cgCenterImage.addClass('cg-center-image-alternative-file-type cg-center-image-'+ImgType);
    }
    if($cgCenterImage.parent().is('a')){
        $cgCenterImage.unwrap();
    }

    if(
        isAlternativeFileType == 'audio'
    ){
        if($cgCenterImageParent.height()<295){
            // because of audio image height is min 295px in style.css
            $cgCenterImageParent.css({
                'height': '295px',
                'max-height': '295px'
            });
        }
        $cgCenterImage.addClass('cg-center-image-alternative-file-type-audio');
        $cgCenterImage.append('<div class="cg-center-image-audio"><audio onplay="cgJsClass.gallery.views.singleViewFunctions.audioOnplay(event)" controls>\n' +
            '  <source src="'+originalSource+'" type="audio/mpeg">\n' + // mpeg simply works for all
            'Your browser does not support the audio element.\n' +
            '</audio></div>');
        if(
            cgJsData[gid].options.visual['Field3IdGalleryView'] &&
            cgJsData[gid].vars.info[realId] &&
            cgJsData[gid].vars.info[realId][cgJsData[gid].options.visual['Field3IdGalleryView']] &&
            cgJsData[gid].vars.info[realId][cgJsData[gid].options.visual['Field3IdGalleryView']]['field-content']
        ){
            $cgCenterImage.append("<div class='cg-center-image-name'>"+cgJsData[gid].vars.info[realId][cgJsData[gid].options.visual['Field3IdGalleryView']]['field-content']+"</div>");
        }else{
            $cgCenterImage.append("<div class='cg-center-image-name'>"+NamePic+"</div>");
        }
    }else if(ImgType=='mp4' || ImgType=='mov'
        || ImgType=='avi' || ImgType=='webm' || ImgType=='wmv'){
        $cgCenterImage.append('<div class="cg-center-image-video"><video onplay="cgJsClass.gallery.views.singleViewFunctions.videoOnplay(event)"  controls src="'+originalSource+'" >' +
            '<source src="'+originalSource+'#t=0.001" type="video/mp4" />' +
            '<source src="'+originalSource+'#t=0.001" type="video/'+ImgType+'" /></video>' +
            '</div>');

        if(isFromClickNextPrevFile){
            cgJsClass.gallery.views.singleViewFunctions.setVideoWidthAndHeight($cgCenterImage,$cgCenterDiv,originalSource);
        }

    }else{
        if(cgJsClass.gallery.vars.isInternetExplorer){
            $cgCenterImage.wrap( "<a class='cg-center-image-download-link' ></a>" );
        }else{
            $cgCenterImage.wrap( "<a download='"+NamePic+'.'+ImgType+"' class='cg-center-image-download-link' ></a>" );
        }
        if(
            cgJsData[gid].options.visual['Field3IdGalleryView'] &&
            cgJsData[gid].vars.info[realId] &&
            cgJsData[gid].vars.info[realId][cgJsData[gid].options.visual['Field3IdGalleryView']] &&
            cgJsData[gid].vars.info[realId][cgJsData[gid].options.visual['Field3IdGalleryView']]['field-content']
        ){
            $cgCenterImage.append("<div class='cg-center-image-name'>"+cgJsData[gid].vars.info[realId][cgJsData[gid].options.visual['Field3IdGalleryView']]['field-content']+"</div>");
        }else{
            $cgCenterImage.append("<div class='cg-center-image-name'>"+NamePic+"</div>");
        }
    }

    if(isFromClickNextPrevFile){
        cgJsClass.gallery.views.singleViewFunctions.setDownloadLink(gid,realId,$cgCenterDiv,originalSource);
    }

    $cgCenterImage.css('top','');
    if(realId==817){
        //debugger
    }

    if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed && !isFromClickNextPrevFile){
        if(isResizeBlogViewOnly && cgJsData[gid].vars.rawData[realId].MultipleFilesParsed && cgJsData[gid].vars.rawData[realId].selectedOrder>=2){
            // do not set top
        }else{
            var top = ($cgCenterImageParent.height()-220)/2;
            if(isResizeBlogViewOnly && $cgCenterImageParent.hasClass('cg-center-image-parent-multiple-files-clicked')){
                // do not set top
            }else{
                if(top>0){
                    //$cgCenterImage.css('top',top+'px');
                }
            }
            //   $cgCenterImage.remove();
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

            if(isAlternativeFileType && isAlternativeFileType=='video'){
                // cg_append class is important to set for sliderView
                var $imageObject = jQuery('<video width="100%" height="100%" class="cg_append cg_append_alternative_file_type_video" id="cg_append'+realId+'" >' +
                    '<source src="'+imgSrcOriginal+'#t=0.001" type="video/mp4">' +
                    '<source src="'+imgSrcOriginal+'#t=0.001" type="video/'+imgType+'">' +
                    '</video>');
            }else{
                if(isAlternativeFileType=='audio' && $cgCenterImageParent.height()<295){
                    // because of audio image height is min 295px in style.css
                    $cgCenterImageParent.css({
                        'height': '295px',
                        'max-height': '295px'
                    });
                }

                var $imageObject = jQuery('<figure class="cg_figure"><div id="cg_append'+realId+'" class="cg_append cg_append_hundert_percent '+cg_append_file_type+' '+cgImageThumbRotation+'"></div><figcaption class="cg_figcaption"></figcaption></figure>');
            }
            $cg_show.find('>figure,>video').remove();
            $cg_show.prepend($imageObject);

        }

        if(isFromClickNextPrevFile){
            cgJsClass.gallery.views.singleViewFunctions.setDownloadLink(gid,realId,$cgCenterDiv,imgSrcOriginal);
        }

    }


}