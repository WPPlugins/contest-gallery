cgJsClass.gallery.views.singleViewFunctions.setVideoWidthAndHeight = function($cgCenterImage,cgCenterDiv,originalSource){

        // preset video container to common ration 1920 * 1080 1080/1920 = 0.5625
        var widthContainer = cgCenterDiv.width()-80;// 40 padding left and right
        var heightContainer = widthContainer*0.5625 ;

        $cgCenterImage.css({
            'max-width': widthContainer+'px',
            'max-height': heightContainer+'px',
            'width': widthContainer+'px',
            'height': heightContainer+'px'
        });

        var video = $cgCenterImage.find('video').get(0);

        if(cgJsClass.gallery.vars.videosMetadataLoaded[originalSource]){

            var $video = $cgCenterImage.find('video');

            $video.width(cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoWidth);
            $video.height(cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoHeight);

            var widthForCalculation = cgCenterDiv.width()-80;// 40 padding left and right

            if(cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoWidth>=widthForCalculation){
                var videoWidth = widthForCalculation;
                var videoHeight = (widthForCalculation/cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoWidth)*cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoHeight;// widthForCalculation/video.videoWidth = factor
            }else{
                var videoWidth = cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoWidth;
                var videoHeight = cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoHeight;
            }

            var $video = $cgCenterImage.find('video');

            $video.width(videoWidth);
            $video.height(videoHeight);

        }else{
            video.addEventListener('loadedmetadata', function(e){

                var widthForCalculation = cgCenterDiv.width()-80;// 40 padding left and right

                if(video.videoWidth>=widthForCalculation){
                    var videoWidth = widthForCalculation;
                    var videoHeight = (widthForCalculation/video.videoWidth)*video.videoHeight;// widthForCalculation/video.videoWidth = factor
                }else{
                    var videoWidth = video.videoWidth;
                    var videoHeight = video.videoHeight;
                }

                var $video = $cgCenterImage.find('video');

                $video.width(videoWidth);
                $video.height(videoHeight);

                cgJsClass.gallery.vars.videosMetadataLoaded[originalSource] = {};
                cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoWidth = video.videoWidth;
                cgJsClass.gallery.vars.videosMetadataLoaded[originalSource].videoHeight = video.videoHeight;

            });
        }

    }
cgJsClass.gallery.views.singleViewFunctions.audioOnplay = function(e){
        //console.log('audioOnplay');
        //console.log(e);

        var $element = jQuery(e.target);
        $element.addClass('cg-is-audio-playing');

        jQuery('body .cg-center-image-audio audio').each(function (){
            if(!jQuery(this).hasClass('cg-is-audio-playing')){
                jQuery(this).get(0).pause();
            }
        });

        $element.removeClass('cg-is-audio-playing');

        jQuery('body .cg-center-image-video video').each(function (){
            jQuery(this).get(0).pause();
        });

    }
cgJsClass.gallery.views.singleViewFunctions.videoOnplay =  function(e){
        //console.log('audioOnplay');
        //console.log(e);

        var $element = jQuery(e.target);
        $element.addClass('cg-is-video-playing');

        jQuery('body .cg-center-image-video video').each(function (){
            if(!jQuery(this).hasClass('cg-is-video-playing')){
                jQuery(this).get(0).pause();
            }
        });

        $element.removeClass('cg-is-video-playing');

        jQuery('body .cg-center-image-audio audio').each(function (){
            jQuery(this).get(0).pause();
        });

    }
cgJsClass.gallery.views.singleViewFunctions.editCloseInfoUserGallery =  function($cgCenterDiv){
        var gid = $cgCenterDiv.attr('data-cg-gid');
        var realId = $cgCenterDiv.attr('data-cg-real-id');
        //var dataCgOrder = $cgCenterDiv.attr('data-cg-order');
        var gidForCenterDivElements = $cgCenterDiv.attr('data-cg-gid-for-center-div-elements');

        $cgCenterDiv.find('.cg-center-image-info-edit-icon-container').removeClass('cg_edit_started');
        $cgCenterDiv.find('.cg-center-image-comments-div-show-more-info').removeClass('cg_edit_started');
        cgJsClass.gallery.views.checkIfTopBottomArrowsRequired(gid,gidForCenterDivElements,true);

        cgJsClass.gallery.views.setInfoSingleImageView(realId,gid,false,gidForCenterDivElements);
        cgJsClass.gallery.info.setWatermarkGalleryView(realId,gid);
        cgJsClass.gallery.info.setInfoGalleryView(realId, gid, true,cgJsData[gid].imageObject[realId],(cgJsData[gid].imageObject[realId]) ? cgJsData[gid].imageObject[realId].height : undefined);
        var $cgCenterImageInfoDivParent = $cgCenterDiv.find('.cg-center-image-info-div-parent');
        $cgCenterImageInfoDivParent.removeClass('cg_edit');
    }
cgJsClass.gallery.views.singleViewFunctions.editOpenInfoUserGallery =  function($,object,$cgCenterDiv){

        $cgCenterDiv.find('.cg-center-image-info-div-parent-parent').removeClass('cg-center-image-show-more-expanded');
        $cgCenterDiv.find('.cg-center-image-info-div-container').removeClass('cg-center-image-show-more-expanded').addClass('cg-center-image-comments-div-show-more-available')
        $cgCenterDiv.find('.cg-center-image-info-edit-icon-container').addClass('cg_edit_started');
        $cgCenterDiv.find('.cg-center-image-comments-div-show-more-info').addClass('cg_edit_started').removeClass('cg_hide cg-center-image-show-more-expanded');

        var $cgCenterImageInfoDivParent = $(object).closest('.cg-center-image-info-div-parent');
        $cgCenterImageInfoDivParent.addClass('cg_edit');
        $cgCenterDiv.css({'height':'unset','min-height':'unset'});
        var realId = $cgCenterDiv.attr('data-cg-real-id');
        var gid = $cgCenterDiv.attr('data-cg-gid');

        var $cgCenterImageInfoDivContainer = $cgCenterImageInfoDivParent.find('.cg-center-image-info-div-container');
        $cgCenterImageInfoDivContainer.empty();

        for(var index in cgJsData[gid].singleViewOrder){
            if(!cgJsData[gid].singleViewOrder.hasOwnProperty(index)){
                break;
            }
            var fieldIdToBeEdited = cgJsData[gid].singleViewOrder[index]['id'];
            for(var fieldId in cgJsData[gid].forms.upload){
                if(!cgJsData[gid].forms.upload.hasOwnProperty(fieldId)){
                    break;
                }
                if(fieldIdToBeEdited==fieldId){
                    var Field_Type = cgJsData[gid].forms.upload[fieldId]['Field_Type'];
                    var content = '';
                    if(cgJsData[gid].vars.info[realId]){
                        if(cgJsData[gid].vars.info[realId][fieldId]){
                            content = cgJsData[gid].vars.info[realId][fieldId]['field-content'];
                        }
                    }
                    content = content.replace(/\\/g,'');

                    var fieldTitle = cgJsData[gid].forms.upload[fieldId]['Field_Content']['titel'];
                    fieldTitle = fieldTitle.replace(/\\/g,'');

                    var $cgCenterImageInfoDiv = $('<div class="cg-center-image-info-div"><p>'+fieldTitle+':</p></div>');
                    //if(Field_Type=='url-f' || Field_Type=='select-f' || Field_Type=='date-f' || Field_Type=='selectc-f' || Field_Type=='text-f' || Field_Type=='comment-f'){// then there are fields to edit for user gallery
                    if(Field_Type=='text-f' || Field_Type=='url-f'){
                        $cgCenterImageInfoDiv.append('<div class="cg-center-image-info-div-content-input"><input type="text" name="cg-field-id['+fieldId+']" data-cg-input-field-id="'+fieldId+'" data-cg-input-field-title="'+fieldTitle+'" data-cg-input-field-type="'+Field_Type+'"  class="cg-field-id-input-content" value="'+content+'" /></div>');
                    }
                    if(Field_Type=='comment-f'){
                        $cgCenterImageInfoDiv.append('<div class="cg-center-image-info-div-content-input"><textarea name="cg-field-id['+fieldId+']" data-cg-input-field-id="'+fieldId+'" data-cg-input-field-title="'+fieldTitle+'" data-cg-input-field-type="'+Field_Type+'"  rows="4" class="cg-field-id-input-content" >'+content+'</textarea></div>');
                    }
                    if(Field_Type=='select-f'){
                        var content = cgJsData[gid].forms.upload[fieldId]['Field_Content']['content'];
                        content = content.replace( /\n/g, " " ).split(" ");
                        var $contentForSelect = $('<select class="cg-field-id-input-content"  data-cg-input-field-id="'+fieldId+'"  data-cg-input-field-title="'+fieldTitle+'" data-cg-input-field-type="'+Field_Type+'"  ><option value="0">'+cgJsClass.gallery.language[gid].pleaseSelect+'</option></select>');
                        content.forEach(function (selectValue){
                            var selected = '';
                            if(cgJsData[gid].vars.info[realId]){
                                if(cgJsData[gid].vars.info[realId][fieldId]){
                                    // trim important here
                                    var contentToCompare = cgJsData[gid].vars.info[realId][fieldId]['field-content'];
                                    contentToCompare = contentToCompare.replace(/\\/g,'');
                                    selectValue = selectValue.replace(/\\/g,'');
                                    if(cgJsData[gid].vars.info[realId][fieldId]['field-content'].trim() == selectValue.trim()){
                                        selected = 'selected';
                                    }
                                }
                            }
                            $contentForSelect.append('<option value="'+selectValue+'" '+selected+'>'+selectValue+'</option>');
                        });
                        var $cgCenterImageInfoDivContentInput = $('<div class="cg-center-image-info-div-content-input"></div>');
                        $cgCenterImageInfoDivContentInput.append($contentForSelect);
                        $cgCenterImageInfoDiv.append($cgCenterImageInfoDivContentInput);
                    }
                    if(Field_Type=='selectc-f'){
                        var pleaseSelect = cgJsClass.gallery.language[gid].pleaseSelect.replace(/\\/g,'');
                        var $contentForSelect = $('<select name="cg-cat-id" class="cg-cat-id-input-content"><option value="0">'+pleaseSelect+'</option></select>');
                        for(var categoryId in cgJsData[gid].vars.categories){
                            if(!cgJsData[gid].vars.categories.hasOwnProperty(categoryId)){
                                break;
                            }
                            if(categoryId>0){
                                var selected = '';
                                if(cgJsData[gid].vars.rawData[realId].Category==categoryId){
                                    selected = 'selected';
                                }
                                var nameToAppear = cgJsData[gid].vars.categories[categoryId]['Name'];
                                nameToAppear = nameToAppear.replace(/\\/g,'');
                                $contentForSelect.append('<option value="'+categoryId+'" '+selected+'>'+nameToAppear+'</option>');
                            }
                        }
                        var $cgCenterImageInfoDivContentInput = $('<div class="cg-center-image-info-div-content-input"></div>');
                        $cgCenterImageInfoDivContentInput.append($contentForSelect);
                        $cgCenterImageInfoDiv.append($cgCenterImageInfoDivContentInput);
                    }
                    if(Field_Type=='date-f'){
                        var inputSelector = 'cg_input_date_id_'+realId;
                        var format = cgJsData[gid].forms.upload[fieldId]['Field_Content']['format'];
                        var content = '';
                        if(cgJsData[gid].vars.info[realId]){
                            if(cgJsData[gid].vars.info[realId][fieldId]){
                                content = cgJsData[gid].vars.info[realId][fieldId]['field-content'];
                            }
                        }
                        content = content.replace(/\\/g,'');
                        var $inputSelector = $('<input type="text" id="'+inputSelector+'" autocomplete="off" data-cg-date-format="'+format+'" data-cg-input-field-id="'+fieldId+'" data-cg-input-field-title="'+fieldTitle+'" data-cg-input-field-type="'+Field_Type+'"  value="'+content+'" name="cg-field-id['+fieldId+']" class="cg-field-id-input-content" />');
                        var cgCenterDivClass = 'cg_center_div_image_edit';
                        if(cgJsData[gid].vars.centerWhite){
                            cgCenterDivClass = cgCenterDivClass+' cg_center_white';
                        }
                        cgJsClass.gallery.upload.functions.initInputDate($,$inputSelector,content,cgCenterDivClass);
                        $cgCenterImageInfoDiv.append($('<div class="cg-center-image-info-div-content-input"></div>').append($inputSelector));
                    }

                    $cgCenterImageInfoDivContainer.append($cgCenterImageInfoDiv);
                }
            }
        }

    }
cgJsClass.gallery.views.singleViewFunctions.showExif =  function(gid,realId,$cgCenterDiv,gidForCenterDivElements){

        if(cgJsData[gid].options.pro.hasOwnProperty('ShowExif')){

            if(cgJsData[gid].options.pro.ShowExif==1){

                if(!cgJsData[gid].vars.rawData[realId].hasOwnProperty('Exif')){

                    jQuery.getJSON( cgJsData[gid].vars.uploadFolderUrl+"/contest-gallery/gallery-id-"+cgJsData[gid].vars.gidReal+"/json/image-data/image-data-"+realId+".json",{_: new Date().getTime()}).done(function( data ) {
                    }).done(function(data) {

                        // has to be set here, because was not set in php. Also image Object has to be reset on some places.
                        data.id = realId;
                        data.imageObject = cgJsData[gid].imageObject[realId];

                        if(data.hasOwnProperty('Exif')){
                            if(data.Exif!=0){
                                cgJsData[gid].vars.rawData[realId].Exif = data.Exif;
                                cgJsClass.gallery.views.singleViewFunctions.showExifData(gid,realId,$cgCenterDiv,gidForCenterDivElements);
                            }
                        }

                    });

                }else{

                    if(cgJsData[gid].vars.rawData[realId].Exif!=0){
                        cgJsClass.gallery.views.singleViewFunctions.showExifData(gid,realId,$cgCenterDiv,gidForCenterDivElements);
                    }

                }

            }

        }


    }
cgJsClass.gallery.views.singleViewFunctions.showExifData =  function(gid,realId,$cgCenterDiv,gidForCenterDivElements){

        var show = false;

        if(!gidForCenterDivElements){
            gidForCenterDivElements = gid;
        }

        $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements).addClass('cg_hide');
/*
       if(realId==1285){
            debugger
        }*/

        if(cgJsData[gid].vars.rawData[realId].Exif && typeof cgJsData[gid].vars.rawData[realId].Exif == 'object'){
            if(cgJsData[gid].vars.rawData[realId].Exif.hasOwnProperty('DateTimeOriginal')){
                if(cgJsData[gid].options.general['ShowExifDateTimeOriginal']==1){// another condition then other properties, without undefined check, because of possible pro feature
                    var dateTimeOriginalSplitted = cgJsData[gid].vars.rawData[realId].Exif.DateTimeOriginal.split(':');
                    var dateTimeOriginalObject = {};
                    dateTimeOriginalObject['YYYY'] = dateTimeOriginalSplitted[0].trim();
                    dateTimeOriginalObject['MM'] = dateTimeOriginalSplitted[1].trim();
                    dateTimeOriginalObject['DD'] = dateTimeOriginalSplitted[2].split(' ')[0].trim();
                    try{
                        var dateTimeByFormat = cgJsData[gid].options.general['ShowExifDateTimeOriginalFormat'];
                        dateTimeByFormat = dateTimeByFormat.replace('YYYY',dateTimeOriginalObject['YYYY']);
                        dateTimeByFormat = dateTimeByFormat.replace('MM',dateTimeOriginalObject['MM']);
                        dateTimeByFormat = dateTimeByFormat.replace('DD',dateTimeOriginalObject['DD']);
                    }catch (e) {
                        dateTimeByFormat = cgJsData[gid].vars.rawData[realId].Exif.DateTimeOriginal;
                    }
                    $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements+ ' .cg-exif-date-time-original').removeClass('cg_hide').find('.cg-exif-date-time-original-text').text(dateTimeByFormat);
                    show = true;
                }
            }

            if(cgJsData[gid].vars.rawData[realId].Exif.hasOwnProperty('MakeAndModel')){// Make And Model or only Model might be available
                if(cgJsData[gid].options.general['ShowExifModel']==1 || typeof cgJsData[gid].options.general['ShowExifModel'] == 'undefined'){
                    $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements+ ' .cg-exif-model').removeClass('cg_hide').find('.cg-exif-model-text').text(cgJsData[gid].vars.rawData[realId].Exif.MakeAndModel);
                    show = true;
                }
            }else if(cgJsData[gid].vars.rawData[realId].Exif.hasOwnProperty('Model')){// Make And Model or only Model might be available
                if(cgJsData[gid].options.general['ShowExifModel']==1 || typeof cgJsData[gid].options.general['ShowExifModel'] == 'undefined'){
                    $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements+ ' .cg-exif-model').removeClass('cg_hide').find('.cg-exif-model-text').text(cgJsData[gid].vars.rawData[realId].Exif.Model);
                    show = true;
                }
            }

            if(cgJsData[gid].vars.rawData[realId].Exif.hasOwnProperty('ApertureFNumber')){
                if(cgJsData[gid].options.general['ShowExifApertureFNumber']==1 || typeof cgJsData[gid].options.general['ShowExifModel'] == 'undefined'){
                    $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements+ ' .cg-exif-aperturefnumber').removeClass('cg_hide').find('.cg-exif-aperturefnumber-text').text(cgJsData[gid].vars.rawData[realId].Exif.ApertureFNumber);
                    show = true;
                }
            }

            if(cgJsData[gid].vars.rawData[realId].Exif.hasOwnProperty('ExposureTime')){
                if(cgJsData[gid].options.general['ShowExifExposureTime']==1 || typeof cgJsData[gid].options.general['ShowExifModel'] == 'undefined'){
                    $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements+ ' .cg-exif-exposuretime').removeClass('cg_hide').find('.cg-exif-exposuretime-text').text(cgJsData[gid].vars.rawData[realId].Exif.ExposureTime);
                    show = true;
                }
            }

            if(cgJsData[gid].vars.rawData[realId].Exif.hasOwnProperty('ISOSpeedRatings')){
                if(cgJsData[gid].options.general['ShowExifISOSpeedRatings']==1 || typeof cgJsData[gid].options.general['ShowExifModel'] == 'undefined'){
                    $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements+ ' .cg-exif-isospeedratings').removeClass('cg_hide').find('.cg-exif-isospeedratings-text').text(cgJsData[gid].vars.rawData[realId].Exif.ISOSpeedRatings);
                    show = true;
                }
            }

            if(cgJsData[gid].vars.rawData[realId].Exif.hasOwnProperty('FocalLength')){
                if(cgJsData[gid].options.general['ShowExifFocalLength']==1 || typeof cgJsData[gid].options.general['ShowExifModel'] == 'undefined'){
                    $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements+ ' .cg-exif-focallength').removeClass('cg_hide').find('.cg-exif-focallength-text').text(cgJsData[gid].vars.rawData[realId].Exif.FocalLength);
                    show = true;
                }
            }
        }

        if(show){
            $cgCenterDiv.find('#cgCenterImageExifData'+gidForCenterDivElements).removeClass('cg_hide');
            if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
      //          setTimeout(function (){
                    var $cgCenterImageParent = $cgCenterDiv.find('#cgCenterImageParent'+gidForCenterDivElements);
                    var $cgCenterImage = $cgCenterDiv.find('#cgCenterImage'+gidForCenterDivElements);
                    //console.log($cgCenterImage.attr('data-cg-image-src-onload'));
                    //console.log($cgCenterImageParent.css('height'));
                    //console.log($cgCenterImage.attr('data-cg-new-height-image'));
                    var top = (parseFloat($cgCenterImageParent.css('height')) - parseFloat($cgCenterImage.attr('data-cg-new-height-image')));
                    if(top!=0){
                        top = top/2*-1;
                    }
                    //console.log('top');
                    //console.log(top);
                    //debugger
                    $cgCenterDiv.find('#cgCenterImageExifDataSub'+gidForCenterDivElements).css('top',top+'px');
     //           },0)
            }
        }

    }
cgJsClass.gallery.views.singleViewFunctions.setFurtherSteps =  function(gid,order,isFromBlogLogicNotFromScroll){

        // check steps
        var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);
        var stepNumber = Math.floor(order/PicsPerSite+1);
        var $cg_further_images_container = jQuery('#cgFurtherImagesContainerDiv'+gid);
        $cg_further_images_container.find('.cg_further_images').removeClass('cg_further_images_selected');
        $cg_further_images_container.find('[data-cg-step='+stepNumber+']').addClass('cg_further_images_selected');

        cgJsClass.gallery.views.clickFurtherImagesStep.cloneStep(gid,$cg_further_images_container,isFromBlogLogicNotFromScroll);

    }
cgJsClass.gallery.views.singleViewFunctions.setSliderMargin =  function(order,gid,direction,isGalleryOpenedSliderLook,realId){// old method scroll horizontal in slider

        var sliderView = false;

        if(cgJsData[gid].options.pro.SliderFullWindow==1 && cgJsClass.gallery.vars.fullwindow){
            sliderView = true;
        }

        if(cgJsData[gid].vars.currentLook=='slider'){

            /*            if(cgJsClass.gallery.vars.isEdge){

                            var mainCGdivWidth = jQuery('#mainCGdiv'+gid).width();
                            var $mainCGallery = jQuery('#mainCGallery'+gid);
                            var newMarginLeft;

                            //var id = jQuery('#mainCGslider'+gid).find('.cg_show[data-cg-order='+order+']').attr('id');
                            var multiplikator = Math.floor(order/cgJsData[gid].vars.maximumVisibleImagesInSlider);

                            newMarginLeft = multiplikator*mainCGdivWidth*-1;
                            $mainCGallery.css('margin-left',newMarginLeft+'px');

                            cgJsClass.gallery.views.singleViewFunctions.setFurtherSteps(gid,order);

                        }else{*/

            var checkStart = Math.floor(cgJsData[gid].vars.maximumVisibleImagesInSlider/2);
            var $mainCGslider = jQuery('#mainCGslider'+gid);

            if(isGalleryOpenedSliderLook == true){
                for(var index in cgJsData[gid].image){

                    if(!cgJsData[gid].image.hasOwnProperty(index)){
                        break;
                    }

                    // firstkey is rowid not realId
                    var firstKey = Object.keys(cgJsData[gid].image[index])[0];
                    if(cgJsData[gid].image[index][firstKey].id==realId){

                        order = parseInt(index);
                    }
                }
            }

            if(order>checkStart){

                //var id = jQuery('#mainCGslider'+gid).find('.cg_show[data-cg-order='+order+']').attr('id');
                // var multiplikator = Math.floor(order)/Math.floor(cgJsData[gid].vars.maximumVisibleImagesInSlider);
                var newMarginLeft = order*cgJsData[gid].vars.widthSliderPreview;

                newMarginLeft = newMarginLeft-((cgJsData[gid].vars.widthmain-cgJsData[gid].vars.widthSliderPreview)/2);

            }else{

                newMarginLeft = 0;

            }

            if(cgJsData[gid].vars.imageDataLength*cgJsData[gid].vars.widthSliderPreview > cgJsData[gid].vars.widthmain){
                //if(newMarginLeft > cgJsData[gid].vars.widthmain){
                $mainCGslider.removeClass('cgCenterDivBackgroundColor');
            }else{
                $mainCGslider.addClass('cgCenterDivBackgroundColor');
            }

            jQuery($mainCGslider).animate({
                scrollLeft: newMarginLeft+'px'
            }, 'fast');

            cgJsClass.gallery.views.singleViewFunctions.setFurtherSteps(gid,order);

            //  }

        }

    }
cgJsClass.gallery.views.singleViewFunctions.slideOutAppend = function (gid,order,realId,firstKey,isGalleryOpened,offsetLeftClickedImage,imageObject,cgCenterDiv,gidForElements,isAlternativeFileType) {

        var last = parseInt(order)+1;

        var FbLike = cgJsData[gid].options.general.FbLike;
        var FbLikeGallery = cgJsData[gid].options.general.FbLikeGallery;
        var AllowRating = cgJsData[gid].options.general.AllowRating;

        var set = false;
        var isLastRow = false;

        //  var collectedWidth = 0;
        // debugger
        // Dann letztes Bild angeklickt
        if(typeof cgJsData[gid].image[last] === 'undefined'){

            cgCenterDiv.insertAfter(imageObject);
            //  cgCenterDiv.insertAfter(cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide'));
            cgCenterDiv.css('display','table');
            //    cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');
            //  cgJsClass.gallery.views.singleView.goToLocation(gid,realId,isGalleryOpened,order,firstKey);
            //     cgJsClass.gallery.views.singleView.createImageUrl(gid,realId,isGalleryOpened);

            cgCenterDiv.find('.cg-center-image').show();
            if(FbLike>=1 && !isAlternativeFileType){
                if(FbLikeGallery>=1){
                }else{
                    cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForElements).show();
                }
            }
            if(AllowRating>=1){
                cgCenterDiv.find('#cgCenterImageRatingDiv'+gidForElements).show();
            }

        }
        else{


            for(var i = parseInt(order)+1; i<=1000; i++){

                if(typeof cgJsData[gid].image[i] !== 'undefined'){

                    //  debugger
                    var firstKeyToCompare = Object.keys(cgJsData[gid].image[i])[0];

                    var categoryId = cgJsData[gid].image[i][firstKeyToCompare]['Category'];

                    if(typeof cgJsData[gid].vars.categories[categoryId] != 'undefined'){


                        if(cgJsData[gid].vars.showCategories == true && cgJsData[gid].vars.categories[categoryId]['Checked']==false){

                            //cgJsData[gid].image[index][firstKey]['imageObject'].remove();

                            return;

                        }

                    }

                    var imageObjectToCompare = cgJsData[gid].image[i][firstKeyToCompare]['imageObject'];

                    var offsetLeftToCompare = imageObjectToCompare.get(0).offsetLeft;// so ist schneller

                    if(offsetLeftToCompare <= offsetLeftClickedImage){

                        set = true;

                        cgCenterDiv.insertBefore(imageObjectToCompare);
                        cgCenterDiv.css('display','table');
                        //      cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');
                        //    cgJsClass.gallery.views.singleView.goToLocation(gid,realId,isGalleryOpened,order,firstKey);
                        //   cgJsClass.gallery.views.singleView.createImageUrl(gid,realId,isGalleryOpened);

                        if(!cgJsData[gid].vars.translateX && cgJsClass.gallery.vars.fullwindow){
                            cgCenterDiv.addClass('cg_min_height_1000');
                        }

                        cgCenterDiv.find('.cg-center-image').show();
                        if(FbLike>=1 && !isAlternativeFileType){
                            if(FbLikeGallery>=1){
                            }else{
                                cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForElements).show();
                            }
                        }
                        if(AllowRating>=1){
                            cgCenterDiv.find('#cgCenterImageRatingDiv'+gidForElements).show();
                        }

                        break;

                    }

                }

            }

            // then image in last row was clicked!!!
            if(set==false){

                //console.log('last row');

                isLastRow = true;

                var key = Object.keys(cgJsData[gid].image[cgJsData[gid].image.length-1])[0];
                var lastImageObject = cgJsData[gid].image[cgJsData[gid].image.length-1][key]['imageObject'];

                cgCenterDiv.insertAfter(lastImageObject);
                cgCenterDiv.css('display','table');
                //     cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');

                // for right appearence without jumping for slideTransition slideDown
                if(!cgJsData[gid].vars.translateX && cgJsClass.gallery.vars.fullwindow){
                    cgCenterDiv.addClass('cg_min_height_1000');
                }
                cgCenterDiv.find('.cg-center-image').show();

                if(FbLike>=1 && !isAlternativeFileType){
                    if(FbLikeGallery>=1){
                    }else{
                        cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gidForElements).show();
                    }
                }

                if(AllowRating>=1){
                    cgCenterDiv.find('#cgCenterImageRatingDiv'+gidForElements).show();
                }

            }else{
                //  cgJsData[gid].vars.mainCGdiv.removeClass('cg_display_inline_block');
            }

        }

        return isLastRow;

    }
cgJsClass.gallery.views.singleViewFunctions.clickNextStep = function (gid) {

        var sliderView = false;

        if(cgJsData[gid].vars.currentLook=='slider'){
            sliderView = true;
        }

        if(sliderView==false){
            var $cgCenterDiv = cgJsData[gid].vars.cgCenterDiv;
            var $nextStepArrow = $cgCenterDiv.find('.cg-center-arrow-right-next-step');
            if($nextStepArrow.length>=1){
                if($nextStepArrow.hasClass('cg_center_pointer_event_none')==false){
                    $nextStepArrow.click();
                }
            }
        }

    }
cgJsClass.gallery.views.singleViewFunctions.clickPrevStep = function (gid) {

        var sliderView = false;

        if(cgJsData[gid].vars.currentLook=='slider'){
            sliderView = true;
        }

        if(sliderView==false){
            var $cgCenterDiv = cgJsData[gid].vars.cgCenterDiv;
            var $prevStepArrow = $cgCenterDiv.find('.cg-center-arrow-left-prev-step');
            if($prevStepArrow.length>=1){
                if($prevStepArrow.hasClass('cg_center_pointer_event_none')==false){
                    $prevStepArrow.click();
                }
            }
        }

    }
cgJsClass.gallery.views.singleViewFunctions.showCGcenterDivAfterGalleryLoad =  function (gid,$mainCGallery,gidForSingleViewElements) {

        setTimeout(function () {


            var $mainCGdiv = $mainCGallery.closest('.mainCGdiv');

            $mainCGdiv.find('#cgLdsDualRingMainCGdivHide'+gid).addClass('cg_hide');
            $mainCGallery.css('visibility','visible').addClass('cg_fade_in').removeClass('cg_hidden');

            $mainCGdiv.find('.cg_gallery_thumbs_control .cg_view_switcher').removeClass('cg_disabled');
        },400);

        return;

        $mainCGdiv.find('.cg_gallery_thumbs_control .cg_view_switcher').addClass('cg_disabled');

        setTimeout(function () {

            $mainCGallery.find('.cgCenterDiv').hide();
            $mainCGallery.css('visibility','visible');
            $mainCGallery.removeClass('cg_fade_in');
            $mainCGallery.removeClass('cg_fade_in_new');
            $mainCGallery.find('.cgCenterDiv').css('min-height','unset');
            $mainCGallery.find('.cgCenterDiv').css('height','unset');
            $mainCGallery.find('.cgCenterDiv').removeClass('cg_hide_override').slideDown(function () {
                $mainCGallery.find('.cgCenterDiv').css('display','table');
                $mainCGdiv.find('.cg_gallery_thumbs_control .cg_view_switcher').removeClass('cg_disabled');
            });

        },300);

    }
cgJsClass.gallery.views.singleViewFunctions.cloneCommentDiv =  function (gid,realId,$cgCenterDiv,imageObject,gidForElements,isForBlogView) {

        if(cgJsData[gid].options.general.AllowComments==2){
            $cgCenterDiv.find('#cgCenterImageCommentsDivEnter'+gidForElements+'').addClass('cg_hide');
        }

        if(cgJsData[gid].options.general.HideCommentNameField==1 || cgJsClass.gallery.vars.isLoggedIn){
            $cgCenterDiv.find('#cgCenterImageCommentsDivEnterTitleDiv'+gidForElements+'').addClass('cg_hide');
        }

        if(cgJsData[gid].options.general.HideCommentNameField==1){
            $cgCenterDiv.find('#cgCenterImageCommentsDivEnterTitleDiv'+gidForElements+'').addClass('cg_hide');
        }

        // clone append comment div
        $cgCenterDiv.find('#cgCenterImageCommentsDivTitle'+gidForElements+'').empty();

        //
        $cgCenterDiv.find('#cgCenterImageCommentsDivEnterTitle'+gidForElements+'').empty();
        $cgCenterDiv.find('#cgCenterImageCommentsDivEnterTextarea'+gidForElements+'').empty();
        $cgCenterDiv.find('.cg-emojis-div').addClass('cg_hide');

        if(isForBlogView){
            var commentsDivString = cgJsClass.gallery.comment.setComment(realId,0,gid,false,false,true);
            jQuery(commentsDivString).appendTo($cgCenterDiv.find('#cgCenterImageCommentsDivTitle'+gidForElements+'')).find('.cg_gallery_comments_div').removeClass('cg_center').removeClass('cg_right');
        }else{
            imageObject.find('.cg_gallery_comments_div').clone().appendTo($cgCenterDiv.find('#cgCenterImageCommentsDivTitle'+gidForElements+'')).find('.cg_gallery_comments_div').removeClass('cg_center').removeClass('cg_right');
        }

        $cgCenterDiv.find('#cgCenterImageCommentsDivTitle'+gidForElements+'').append('<hr>');
        $cgCenterDiv.find('.cg_gallery_comments_div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
        $cgCenterDiv.find('.cg_gallery_comments_div .cg_gallery_comments_div_icon').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
        $cgCenterDiv.find('.cg_gallery_comments_div .cg_gallery_comments_div_count').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
        $cgCenterDiv.find('.cg_gallery_comments_div_icon').addClass('cg_inside_center_div');
        $cgCenterDiv.find('.cg-center-image-comments-div-enter-title-label-container .cg-center-image-comments-div-enter-counter').text('99');
        $cgCenterDiv.find('.cg-center-image-comments-div-enter-textarea-label-container .cg-center-image-comments-div-enter-counter').text('999');

        if(cgJsData[gid].rateAndCommentNumbers[realId].CountC == 0){
            //   $cgCenterDiv.find('#cgCenterImageCommentsDivTitle'+gidForElements+'').append('<span class="cg-center-image-comments-div-add-comment"></span>');
            $cgCenterDiv.find('.cg-center-image-comments-div-parent .cg-center-image-info-div-title').addClass('cg-center-image-info-div-title-no-comments');
        }

        if(cgJsData[gid].options.general.AllowComments==2){
            $cgCenterDiv.find('.cg-center-image-comments-div-add-comment').remove();
        }else if(cgJsData[gid].options.general.AllowComments==1){
            $cgCenterDiv.find('.cg-center-image-comments-div-add-comment').removeClass('cg_hide');
        }

        if(cgJsData[gid].rateAndCommentNumbers[realId].CountC >= 1){
            //$cgCenterDiv.find('.cg-center-image-comments-div-parent > .cg-center-image-comments-div-add-comment').removeClass('cg_hide');
            $cgCenterDiv.find('.cg-center-image-comments-div-parent .cg-center-image-info-div-title').removeClass('cg-center-image-info-div-title-no-comments');
        }

    }
cgJsClass.gallery.views.singleViewFunctions.showCommentsAreaOnAddCommentClick =  function ($object) {

        var $cgCenterDiv = $object.closest('.cgCenterDiv');
        var gid = $cgCenterDiv.attr('data-cg-gid');

        if(cgJsData[gid].options.pro['CheckLoginComment']==1 && !cgJsClass.gallery.vars.isLoggedIn){
            cgJsClass.gallery.function.message.show(cgJsClass.gallery.language[gid].YouHaveToBeLoggedInToComment);
            return;
        }

        var $mainCGallery = $object.closest('.mainCGallery');

        $mainCGallery.find('.cg-center-image-comments-div-enter').addClass('cg_hide');
        $mainCGallery.find('.cg-center-image-comments-div-add-comment').removeClass('cg_hide');
        $object.addClass('cg_hide');
        $cgCenterDiv.find('.cg-center-image-comments-div-enter').removeClass('cg_hide');

        if(cgJsData[gid].options.general.HideCommentNameField!=1 && !cgJsClass.gallery.vars.isLoggedIn){
            $cgCenterDiv.find('.cg-center-image-comments-div-enter-title-div').removeClass('cg_hide');
        }

        var profileImage = '';
        var nickname = '';

        if(cgJsClass.gallery.vars.isLoggedIn){
            if(cgJsClass.gallery.vars.profileImages[cgJsClass.gallery.vars.wpUserId]){
                profileImage = cgJsClass.gallery.vars.profileImages[cgJsClass.gallery.vars.wpUserId];
            }
            if(cgJsClass.gallery.vars.nicknames[cgJsClass.gallery.vars.wpUserId]){
                nickname = cgJsClass.gallery.vars.nicknames[cgJsClass.gallery.vars.wpUserId];
            }
        }

        if(profileImage || nickname){
            if(profileImage){
                $cgCenterDiv.find('.cg-center-image-comments-div-enter .cg-center-image-comments-nickname-avatar').addClass('cg_hide');
                $cgCenterDiv.find('.cg-center-image-comments-div-enter .cg-center-image-comments-profile-image').css('background-image','url('+profileImage+')').removeClass('cg_hide').attr('data-cg-wp-user-id',cgJsClass.gallery.vars.wpUserId);
                $cgCenterDiv.find('.cg-center-image-comments-div-enter .cg-center-image-comments-nickname-text').addClass('cg-center-show-profile-image-full');
            }
            if(nickname){
                if(!profileImage){
                    $cgCenterDiv.find('.cg-center-image-comments-div-enter .cg-center-image-comments-nickname-avatar').removeClass('cg_hide');
                }
                $cgCenterDiv.find('.cg-center-image-comments-div-enter .cg-center-image-comments-nickname-text').text(nickname).removeClass('cg_hide');
            }
            $cgCenterDiv.find('.cg-center-image-comments-div-enter .cg-center-image-comments-user-data').removeClass('cg_hide');
        }

    }
cgJsClass.gallery.views.singleViewFunctions.zoom = function ($,$element,gid,realId,isFromResize,$cg_zoom_container_from_resize) {

        if(cgJsClass.gallery.vars.isMobile){
            var windowWidth = screen.width;
            var windowHeight = screen.height;
        }else{// hits here is for testing on simlators!!!
            var windowWidth = jQuery(window).width();
            var windowHeight = jQuery(window).height();
        }

        // if isFromResize then must be already launched on mobile and has to be rechecked in any case!
        if(
            (parseInt(cgJsData[gid].vars.rawData[realId]['Width'])<(windowWidth-40) && parseInt(cgJsData[gid].vars.rawData[realId]['Height']) < windowHeight)
            &&
            !isFromResize
        ){
            return;
        }

        cgJsClass.gallery.views.singleViewFunctions.$zoomImageDiv = $element;

        var centerImageBackgroundWidth = $element.attr('data-cg-size-width');

        var originalImageWidth = cgJsData[gid].vars.rawData[realId]['Width'];
        var originalImageHeight = cgJsData[gid].vars.rawData[realId]['Height'];
        var cgRotationThumbNumber = cgJsData[gid].vars.rawData[realId]['rThumb'];
        var degreeClass = '';


        if([90,270,180].indexOf(cgRotationThumbNumber) > -1){

            if(cgRotationThumbNumber=='270' || cgRotationThumbNumber=='90'){
                originalImageWidth = cgJsData[gid].vars.rawData[realId]['Height'];
                originalImageHeight = cgJsData[gid].vars.rawData[realId]['Width'];
                if(cgRotationThumbNumber=='90'){
                    degreeClass = 'cg90degree';
                }
                if(cgRotationThumbNumber=='270'){
                    degreeClass = 'cg270degree';
                }
            }

            if(cgRotationThumbNumber=='180'){
                degreeClass = 'cg180degree';
            }

        }

        if(centerImageBackgroundWidth>=800){
            var backGroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(cgJsData[gid].vars.rawData[realId]['large']);
            var background =  'url('+backGroundUrl+') no-repeat center center';// large_size_w will be taken in init single view always! if to small then full!
        }else{
            var backgroundUrl = cgJsClass.gallery.function.general.tools.checkSsl(cgJsData[gid].vars.rawData[realId]['full']);
            var background =  'url('+backgroundUrl+') no-repeat center center';
        }

        var widthImageDivContainer = 800
        var widthImageDiv = 800;
        var imageHeight = windowHeight-50;// for image close div

        //    console.log(cgJsData[gid].vars.rawData[realId]['Width']);
        //   console.log(cgJsData[gid].vars.rawData[realId]['Height']);

        if(originalImageWidth<windowWidth){
            widthImageDiv = parseInt(cgJsData[gid].vars.rawData[realId]['Width']);
        }
        if(originalImageHeight<windowHeight){
            imageHeight = parseInt(cgJsData[gid].vars.rawData[realId]['Height']);
        }

        if([270,90].indexOf(cgRotationThumbNumber) > -1){// calculation has to be different then
            var heightImageDiv = widthImageDiv*parseInt(cgJsData[gid].vars.rawData[realId]['Width'])/parseInt(cgJsData[gid].vars.rawData[realId]['Height']);
        } else {
            var heightImageDiv = widthImageDiv*parseInt(cgJsData[gid].vars.rawData[realId]['Height'])/parseInt(cgJsData[gid].vars.rawData[realId]['Width']);
        }

        var topLeftStyleForRotatedImages = '';
        degreeClass
        // if([270,90,180].indexOf(cgRotationThumbNumber) > -1){
        var left = 0;
        var top = 0;
        var isCalculateLeft = false;
        var isCalculateTop = false;
        if([270,90].indexOf(cgRotationThumbNumber) > -1){
            if(originalImageHeight<windowWidth){
                isCalculateLeft = true
            }
            if(originalImageWidth<windowHeight){
                isCalculateTop = true
            }
        }else {
            if(originalImageWidth<windowWidth){
                isCalculateLeft = true
            }
            if(originalImageHeight<windowHeight){
                isCalculateTop = true
            }
        }

        //    if(isCalculateLeft){
        if([90,270].indexOf(cgRotationThumbNumber) > -1){
            left = (windowWidth-heightImageDiv)/2;
        }else{
            left = (windowWidth-widthImageDiv)/2;
        }
        //      }

        //       if(isCalculateTop){
        if([90,270].indexOf(cgRotationThumbNumber) > -1){
            top = (windowHeight-widthImageDiv)/2;
        }else{
            top = (windowHeight-heightImageDiv)/2;
        }
        //     }

        if(left<0){
            left = 0;
        }

        if(top<0){
            top = 0;
        }

        topLeftStyleForRotatedImages = 'top:'+top+'px;left:'+left+'px;';
        //  }

        var cgBorderRadiusClass = '';
        var cg_center_white_class = '';

        if(cgJsData[gid].options.visual.BorderRadius){
            cgBorderRadiusClass = 'cg_border_radius_controls_and_containers';
        }

        if(cgJsData[gid].vars.centerWhite){
            cg_center_white_class = 'cg_center_white';
        }else{
            cg_center_white_class = 'cg_center_black';
        }

        var $image = $('<div style="width:'+windowWidth+'px;height:'+windowHeight+'px;" class="cg_zoom_container '+cg_center_white_class+'" data-cg-gid="'+gid+'" data-cg-real-id="'+realId+'" >' +
            '<div class="cg_zoom_close '+cgBorderRadiusClass+'  '+cg_center_white_class+'"></div>' +
            //     '<div style="width:'+widthImageDivContainer+'px;height:'+windowHeight+'px;" class="cg_zoom_image_container">' +
            '<div class="cg_zoom_image_container">' +
            //      '<div style="background: url(\"'+backgroundUrl+'\") no-repeat center center;"></div>' +
            '<div style="background: '+background+';width:'+widthImageDiv+'px;height:'+heightImageDiv+'px;'+topLeftStyleForRotatedImages+'" class="cg_zoom_image '+degreeClass+'"></div>' +
            '</div>'+
            '</div>'
        );

        if(isFromResize){
            $cg_zoom_container_from_resize.remove();
        }
        cgJsClass.gallery.vars.dom.body.prepend($image);
        cgJsClass.gallery.vars.dom.body.addClass('cg_no_scroll');
        cgJsClass.gallery.vars.dom.html.addClass('cg_no_scroll');

        if(widthImageDiv>windowWidth){
            var scrollLeft = (800-windowWidth)/4;// no idea why /4 :)
            $image.animate({
                scrollLeft: scrollLeft+'px'
            },0, function () {
            });
        }
        if(heightImageDiv>windowHeight){
            var scrollTop = (heightImageDiv-windowHeight)/4;// no idea why /4 :)
            $image.animate({
                scrollTop: scrollTop+'px'
            },0, function () {
            });
        }
    }
cgJsClass.gallery.views.singleViewFunctions.zoomClose =  function(jQuery,$closeButton){
        if($closeButton){
            $closeButton.closest('.cg_zoom_container').remove();
            cgJsClass.gallery.vars.dom.body.removeClass('cg_no_scroll');
            cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
            cgJsClass.gallery.views.singleViewFunctions.$zoomImageDiv = null;
        } else{
            jQuery('body > .cg_zoom_container').remove();
            cgJsClass.gallery.vars.dom.body.removeClass('cg_no_scroll');
            cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
            cgJsClass.gallery.views.singleViewFunctions.$zoomImageDiv = null;
        }
}
cgJsClass.gallery.views.singleViewFunctions.calculateChars =  function($object){
        var length = $object.val().length;
        //You can add delete key event code as well over here for windows users.
        var startValue = 99;
        if($object.hasClass('cg-center-image-comments-div-enter-textarea')){
            startValue = 999;
        }
        $object.closest('.cg-center-image-comments-div-enter-container').find('.cg-center-image-comments-div-enter-counter').text(startValue-length);
    }
cgJsClass.gallery.views.singleViewFunctions.setSelectedFileDataIfMultipleFilesOrExif = function(gid,realId){

        if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){

            // set also data for realIdSource here at the beginning
            if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed && !cgJsData[gid].vars.rawData[realId].MultipleFilesParsedRealIdSourceSet){

                for(var multipleFilesOrder in cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
                    if(!cgJsData[gid].vars.rawData[realId].MultipleFilesParsed.hasOwnProperty(multipleFilesOrder)){
                        break;
                    }

                    if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].isRealIdSource){
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['WpUpload'] = cgJsData[gid].vars.rawData[realId]['WpUpload'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['post_title'] = cgJsData[gid].vars.rawData[realId]['post_title'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['post_name'] = cgJsData[gid].vars.rawData[realId]['post_name'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['post_content'] = cgJsData[gid].vars.rawData[realId]['post_content'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['post_excerpt'] = cgJsData[gid].vars.rawData[realId]['post_excerpt'];// might be not available in real vars.rawData
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['post_mime_type'] = cgJsData[gid].vars.rawData[realId]['post_mime_type'];// might be not available in real vars.rawData
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['medium'] = cgJsData[gid].vars.rawData[realId]['medium'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['large'] = cgJsData[gid].vars.rawData[realId]['large'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['full'] = cgJsData[gid].vars.rawData[realId]['full'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['guid'] = cgJsData[gid].vars.rawData[realId]['guid'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['type'] = cgJsData[gid].vars.rawData[realId]['type'];// might be not available in real vars.rawData
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['NamePic'] = cgJsData[gid].vars.rawData[realId]['NamePic'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['ImgType'] = cgJsData[gid].vars.rawData[realId]['ImgType'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['Width'] = cgJsData[gid].vars.rawData[realId]['Width'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['Height'] = cgJsData[gid].vars.rawData[realId]['Height'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['imgSrcOriginalWidth'] = cgJsData[gid].vars.rawData[realId]['Width'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['imgSrcOriginalHeight'] = cgJsData[gid].vars.rawData[realId]['Height'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['rThumb'] = cgJsData[gid].vars.rawData[realId]['rThumb'];
                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder]['Exif'] = cgJsData[gid].vars.rawData[realId]['Exif'];

                        cgJsData[gid].vars.rawData[realId].MultipleFilesParsedRealIdSourceSet = true;
                    }

                }

            }

            //console.log('cgJsData[gid].vars.rawData[realId].MultipleFilesParsed');
            //console.log(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed);

            var selectedOrder = 1;

            for(var multipleFilesOrder in cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
                if(!cgJsData[gid].vars.rawData[realId].MultipleFilesParsed.hasOwnProperty(multipleFilesOrder)){
                    break;
                }
                if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].selected){
                    selectedOrder = multipleFilesOrder;
                    break;
                }
            }

/*            if(realId==1274){
                debugger
            }*/
            if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]){
                var isRealIdSource = cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder].isRealIdSource;
                cgJsData[gid].vars.rawData[realId].selectedOrder = selectedOrder;
                cgJsData[gid].vars.rawData[realId]['WpUpload'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['WpUpload'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['WpUpload'];
                cgJsData[gid].vars.rawData[realId]['post_title'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['post_title'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['post_title'];
                cgJsData[gid].vars.rawData[realId]['post_name'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['post_name'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['post_name'];
                cgJsData[gid].vars.rawData[realId]['post_content'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['post_content'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['post_content'];
                cgJsData[gid].vars.rawData[realId]['post_excerpt'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['post_excerpt'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['post_excerpt'];
                cgJsData[gid].vars.rawData[realId]['post_mime_type'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['post_mime_type'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['post_mime_type'];
                cgJsData[gid].vars.rawData[realId]['medium'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['medium'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['medium'];
                cgJsData[gid].vars.rawData[realId]['large'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['large'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['large'];
                cgJsData[gid].vars.rawData[realId]['full'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['full'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['full'];
                cgJsData[gid].vars.rawData[realId]['guid'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['guid'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['guid'];
                cgJsData[gid].vars.rawData[realId]['type'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['type'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['type'];
                cgJsData[gid].vars.rawData[realId]['NamePic'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['NamePic'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['NamePic'];
                cgJsData[gid].vars.rawData[realId]['ImgType'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['ImgType'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['ImgType'];
                cgJsData[gid].vars.rawData[realId]['Width'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['Width'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['Width'];
                cgJsData[gid].vars.rawData[realId]['Height'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['Height'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['Height'];
                cgJsData[gid].vars.rawData[realId]['imgSrcOriginalWidth'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['Width'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['imgSrcOriginalWidth'];
                cgJsData[gid].vars.rawData[realId]['imgSrcOriginalHeight'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['Height'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['imgSrcOriginalHeight'];
                cgJsData[gid].vars.rawData[realId]['rThumb'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['rThumb'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['rThumb'];
                cgJsData[gid].vars.rawData[realId]['Exif'] = (isRealIdSource) ? cgJsData[gid].vars.rawDataPreProcessed[realId]['Exif'] : cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['Exif'];
             //   if(!isRealIdSource){// property Exif should not exists for real id source relating current code logic
                  //  cgJsData[gid].vars.rawData[realId]['Exif'] = cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[selectedOrder]['Exif'];
           //     }
            }

        }

    }
cgJsClass.gallery.views.singleViewFunctions.setSelectedFileInMultipleFiles =  function(gid,realId,prev,next,$cgCenterDiv){

        var selectedOrder = 1;

        for(var multipleFilesOrder in cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
            if(!cgJsData[gid].vars.rawData[realId].MultipleFilesParsed.hasOwnProperty(multipleFilesOrder)){
                break;
            }
            if(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].selected){
                selectedOrder = multipleFilesOrder;
                break;
            }
        }

        if(prev){
            if(selectedOrder>=2){
                selectedOrder--;
            }
            $cgCenterDiv.find('cg-center-image-next-file').removeClass('cg_hide');
        }else if(next){
            if(!(multipleFilesOrder>Object.keys(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed).length)){
                selectedOrder++;
            }
            $cgCenterDiv.find('cg-center-image-prev-file').removeClass('cg_hide');
        }

        // reset and set new selected based on selectedOrder
        for(var multipleFilesOrder in cgJsData[gid].vars.rawData[realId].MultipleFilesParsed){
            if(!cgJsData[gid].vars.rawData[realId].MultipleFilesParsed.hasOwnProperty(multipleFilesOrder)){
                break;
            }
            if(multipleFilesOrder == selectedOrder){
                cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].selected = true;
            }else{
                cgJsData[gid].vars.rawData[realId].MultipleFilesParsed[multipleFilesOrder].selected = false;
            }
        }

        cgJsClass.gallery.views.singleViewFunctions.showNextPrevFileArrows(selectedOrder,gid,realId,$cgCenterDiv.find('.cg-center-image-next-file').addClass('cg_hide'),$cgCenterDiv.find('.cg-center-image-prev-file').addClass('cg_hide'));

        cgJsClass.gallery.views.singleViewFunctions.setSelectedFileDataIfMultipleFilesOrExif(gid,realId);

}
cgJsClass.gallery.views.singleViewFunctions.showNextPrevFileArrows =  function(selectedOrder,gid,realId,$cgCenterImageNextFile,$cgCenterImagePrevFile){
    $cgCenterImageNextFile.addClass('cg_hide');
    $cgCenterImagePrevFile.addClass('cg_hide');
    if(selectedOrder==1 || selectedOrder < Object.keys(cgJsData[gid].vars.rawData[realId].MultipleFilesParsed).length){
        $cgCenterImageNextFile.removeClass('cg_hide');
    }
    if(selectedOrder>1){
        $cgCenterImagePrevFile.removeClass('cg_hide');
    }
}
cgJsClass.gallery.views.singleViewFunctions.setDownloadLink =  function(gid,realId,$cgCenterDiv,imgSrcOriginal){
        if(cgJsData[gid].options.visual.OriginalSourceLinkInSlider == '1'){
            if(cgJsClass.gallery.vars.isInternetExplorer){
                $cgCenterDiv.find('.cg-center-image-download-link').attr('href',imgSrcOriginal);
            }else{
                $cgCenterDiv.find('.cg-center-image-download-link').attr({
                    'download':cgJsData[gid].vars.rawData[realId]['NamePic']+'.'+cgJsData[gid].vars.rawData[realId].ImgType,
                    'href':imgSrcOriginal
                });
            }
        }
    }
cgJsClass.gallery.views.singleViewFunctions.$zoomImageDiv =  null;
