cgJsClass.gallery.fbLike.setFbLike= function (realId,arrIndex,objectKey,gIndex) {

        var sliderView = false;

        if(cgJsData[gIndex].vars.currentLook=='thumb' && cgJsData[gIndex].options.general.SliderLook==1){
            sliderView = true;
        }

        if(cgJsData[gIndex].options.pro.SliderFullWindow==1 && cgJsClass.gallery.vars.fullwindow>=1){
            sliderView = true;
        }

        if(cgJsData[gIndex].options.general.FbLike>=1 && cgJsData[gIndex].options.general.FbLikeGallery>=1){

            var $cgFacebookDiv = cgJsClass.gallery.fbLike.createFbLike(realId,gIndex);

              if((cgJsData[gIndex].vars.openedRealId == realId  && cgJsData[gIndex].options.general.FullSizeImageOutGallery!=1 && cgJsData[gIndex].options.general.OnlyGalleryView!=1) || sliderView==true){
                  $cgFacebookDiv.addClass('cg_hide');
              }

            cgJsData[gIndex].imageObject[realId].find('.cg_gallery_info').append($cgFacebookDiv);

        }

};
cgJsClass.gallery.fbLike.createFbLike= function (realId,gid) {

    var timestamp = cgJsData[gid].vars.rawData[realId]['Timestamp'];
    var namePic = cgJsData[gid].vars.rawData[realId]['NamePic'];
    var uploadFolderUrl = cgJsData[gid].vars.uploadFolderUrl;
    var nameFbLikePageUrl = timestamp+'_'+namePic+'413.html';
    var fbLikePageUrl = uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/"+nameFbLikePageUrl;

    var fbContent = jQuery("<div id='cgFacebookGalleryDiv"+realId+"' class='cg_gallery_facebook_div' >"+
        "<iframe src='"+fbLikePageUrl+"'  scrolling='no'"+
        "class='cg_fb_like_iframe_slider_order' id='cg_fb_like_iframe_slider"+realId+"'  name='cg_fb_like_iframe_slider"+realId+"'></iframe>"+
        "</div>");

    return fbContent;

};





