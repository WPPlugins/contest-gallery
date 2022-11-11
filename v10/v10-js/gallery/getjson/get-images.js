cgJsClass.gallery.getJson.getImages = function(uploadFolderUrl,gid,tstamp,isOpenedPage){

    //jQuery('#cgLdsDualRingDivGalleryHide'+gid).removeClass('cg_hide');
    jQuery.ajax({
        cache: false,
        url: uploadFolderUrl+"/contest-gallery/gallery-id-"+cgJsData[gid].vars.gidReal+"/json/"+cgJsData[gid].vars.gidReal+"-images.json",
        dataType: "json",
    }).done(function(data) {
        cgJsData[gid].vars.preRawData = data;
        cgJsClass.gallery.indexeddb.saveJsonGallery(gid,data,tstamp);
        cgJsClass.gallery.getJson.imageDataPreProcess(gid,data,isOpenedPage);
    });

}