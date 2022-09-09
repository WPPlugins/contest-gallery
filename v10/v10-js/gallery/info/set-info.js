cgJsClass.gallery.info.setInfoFromEditImageData = function (gid, realId, data, catId) {
    cgJsData[gid].vars.info[realId] = data;
    if (catId !== null) {
        cgJsData[gid].vars.rawData[realId]['Category'] = catId;
    }
};
cgJsClass.gallery.info.setInfo = function (realId, gid, setInfoSingleView, arrIndex, data, firstLoad, collectInfo, gidForSingleViewElements, $imageObject, heightFromImageObjectSetInViewLoad, widthFromImageObjectSetInViewLoad) {

    var cgCenterDiv = cgJsData[gid].vars.cgCenterDiv;
    cgCenterDiv.find('.cg-top-bottom-arrow').addClass('cg_hide');// important! otherwise might be visible for a short moment over the image!

    if (data == null) {
        data = [];
    }

    var infoSetDone = false;

    if (typeof cgJsData[gid].imageCheck[realId] == 'undefined') {
        cgJsData[gid].imageCheck[realId] = {};
        cgJsData[gid].imageCheck[realId]['has-no-bottom-space'] = cgJsClass.gallery.function.general.tools.checkHasNoBottomSpace(gid, data);
    }



    if ($imageObject) {
        if ($imageObject.attr('data-cg-id') == '12590') {

            // debugger

        }
    }

    //if (Object.keys(data).length > 0) {
    if (true) {// 12. September 2021 can be always processed for right displaying in any cases

        infoSetDone = true;

        cgJsData[gid].vars.info[realId] = data;

        cgJsClass.gallery.info.collectInfo(gid, realId, data);

        // set info in gallery for SEO

        if (typeof cgJsData[gid].imageObject[realId] != 'undefined') {

            var imageObject = cgJsData[gid].imageObject[realId];

            for (var fieldId in data) {

                if (!data.hasOwnProperty(fieldId)) {
                    break;
                }

                imageObject.find('figcaption').append(jQuery('<h4>' + data[fieldId]['field-title'] + '</h4>'));
                imageObject.find('figcaption').append(jQuery('<p>' + data[fieldId]['field-content'] + '</p>'));
                imageObject.find('figcaption').append(jQuery('<hr>'));

            }

            // set title tag
            if (cgJsData[gid].options.visual['Field2IdGalleryView'] >= 1) {
                if (typeof data[cgJsData[gid].options.visual['Field2IdGalleryView']] == 'object') {

                    if (typeof data[cgJsData[gid].options.visual['Field2IdGalleryView']]['field-content'] != 'undefined') {
                        imageObject.find('.cg_append').attr('title', data[cgJsData[gid].options.visual['Field2IdGalleryView']]['field-content']);
                    } else {
                        imageObject.find('.cg_append').attr('title', '');
                    }
                } else {
                    if (cgJsData[gid].vars.isShowTagInGallery) {
                        var categoryId = cgJsData[gid].vars.rawData[realId]['Category'];
                        if (categoryId > 0) {
                            var title = cgJsData[gid].vars.categories[categoryId].Name;
                        } else {
                            var title = cgJsClass.gallery.language[gid].Other;
                        }
                        imageObject.find('.cg_append').attr('title', title);
                    } else {
                        imageObject.find('.cg_append').attr('title', '');
                    }
                }
            }

        }

        cgJsClass.gallery.info.setWatermarkGalleryView(realId,gid);

        // set info in gallery for SEO --- END.vars.info
        if (collectInfo !== true) {
            cgJsClass.gallery.info.setInfoGalleryView(realId, gid, false, $imageObject, heightFromImageObjectSetInViewLoad, widthFromImageObjectSetInViewLoad);
        } else {
            cgJsClass.gallery.function.general.tools.checkIfSmallWidthImageObject(gid, $imageObject, null, heightFromImageObjectSetInViewLoad, widthFromImageObjectSetInViewLoad)
        }

        if (setInfoSingleView == true) {
            cgJsClass.gallery.views.setInfoSingleImageView(realId, gid, true, gidForSingleViewElements);
        }

        cgJsClass.gallery.info.setDeleteImageIcon(realId, gid);

        return;

    } else {

        cgJsData[gid].vars.info[realId] = null;
        cgJsData[gid].fullImageInfoData[realId] = null;

        cgJsClass.gallery.info.collectInfo(gid, realId, data);

        // set title tag
        if (cgJsData[gid].options.visual['Field2IdGalleryView'] >= 1) {
            if (typeof cgJsData[gid].imageObject[realId] != 'undefined') {
                var imageObject = cgJsData[gid].imageObject[realId];
                imageObject.find('.cg_append').attr('title', '');
            }
        }

    }

    cgJsClass.gallery.info.setDeleteImageIcon(realId, gid);

    cgJsClass.gallery.info.setWatermarkGalleryView(realId,gid);

    if ((cgJsData[gid].options.visual['Field1IdGalleryView'] == cgJsData[gid].vars.categoriesUploadFormId && infoSetDone == false && firstLoad != true) || (cgJsData[gid].vars.showCategories == true)) {
        cgJsClass.gallery.info.setInfoGalleryView(realId, gid, false, $imageObject, heightFromImageObjectSetInViewLoad, widthFromImageObjectSetInViewLoad);
        return;
    } else {
        cgJsClass.gallery.function.general.tools.checkIfSmallWidthImageObject(gid, $imageObject, null, heightFromImageObjectSetInViewLoad, widthFromImageObjectSetInViewLoad)
    }

};
cgJsClass.gallery.info.setDeleteImageIcon = function (realId, gid, gidForSingleViewElements, isForCenterDivImage) {

    var imageObject = cgJsData[gid].imageObject[realId];

    if (imageObject && !isForCenterDivImage) {
        if (cgJsData[gid].vars.isUserGallery) {
            if (!imageObject.find('.cg_delete_user_image').length) {
                var hideTillHover = '';
                if (cgJsData[gid].options.general.ShowAlways != 1) {
                    hideTillHover = 'cg_hide_till_hover';
                }
                var infoTitleDiv = imageObject.find('.cg_gallery_info_title');
                if (!infoTitleDiv.length) {
                    infoTitleDiv = jQuery('<div data-cg-id="' + realId + '" data-cg-gid="' + gid + '" class="cg_gallery_info_title ' + hideTillHover + '"></div>');
                    infoTitleDiv.addClass('cg_gallery_info_title_no_title');
                }
                if (imageObject.find('.cg_gallery_info_content').length) {
                    infoTitleDiv.append('<div class="cg_delete_user_image_container" data-cg-tooltip="'+((cgJsData[gid].vars.rawData[realId].MultipleFilesParsed) ? cgJsClass.gallery.language[gid].DeleteImages : cgJsClass.gallery.language[gid].DeleteImage)+'"><div class="cg_delete_user_image" data-cg-gid="' + gid + '" data-cg-real-id="' + realId + '"></div></div>');
                } else {
                    infoTitleDiv.addClass('cg_is_user_gallery').append('<div class="cg_gallery_info_content"></div><div class="cg_delete_user_image_container" data-cg-tooltip="'+((cgJsData[gid].vars.rawData[realId].MultipleFilesParsed) ? cgJsClass.gallery.language[gid].DeleteImages : cgJsClass.gallery.language[gid].DeleteImage)+'"><div class="cg_delete_user_image" data-cg-gid="' + gid + '" data-cg-real-id="' + realId + '"></div></div>');

                    if (cgJsData[gid].vars.modernHover) {
                        imageObject.find('.cg_gallery_info ').prepend(infoTitleDiv);
                    } else {
                        imageObject.find('figure').append(infoTitleDiv);
                    }

                }

            }
        }
    } else {
        // then must be for blog view
        if (cgJsData[gid].vars.isUserGallery && isForCenterDivImage) {
            var hideTillHover = '';
            if (cgJsData[gid].options.general.ShowAlways != 1) {
                hideTillHover = 'cg_hide_till_hover';
            }
            infoTitleDiv = jQuery('<div data-cg-id="' + realId + '" data-cg-gid="' + gid + '" class="cg_gallery_info_title ' + hideTillHover + '"></div>');
            infoTitleDiv.addClass('cg_gallery_info_title_no_title');
            infoTitleDiv.addClass('cg_is_user_gallery').append('<div class="cg_delete_user_image_container" data-cg-tooltip="'+cgJsClass.gallery.language[gid].DeleteImage+'"><div class="cg_delete_user_image" data-cg-gid="' + gid + '" data-cg-real-id="' + realId + '"></div></div>');
            if (cgJsData[gid].vars.currentLook == 'blog') {
                if (cgJsData[gid].cgCenterDivBlogObject[realId]) {
                    if (cgJsData[gid].cgCenterDivBlogObject[realId].find('#cgCenterImage' + gidForSingleViewElements + ' .cg_gallery_info_title').length) {// important to check and remove otherwise wrong real id might be added and removed
                        cgJsData[gid].cgCenterDivBlogObject[realId].find('#cgCenterImage' + gidForSingleViewElements + ' .cg_gallery_info_title').remove();
                    }
                    cgJsData[gid].cgCenterDivBlogObject[realId].find('#cgCenterImage' + gidForSingleViewElements).prepend(infoTitleDiv);
                }
            } else {
                if (cgJsData[gid].vars.cgCenterDiv.find('#cgCenterImage' + gidForSingleViewElements + ' .cg_gallery_info_title').length) {// important to check and remove otherwise wrong real id might be added and removed
                    cgJsData[gid].vars.cgCenterDiv.find('#cgCenterImage' + gidForSingleViewElements + ' .cg_gallery_info_title').remove();
                }
                cgJsData[gid].vars.cgCenterDiv.find('#cgCenterImage' + gidForSingleViewElements).prepend(infoTitleDiv);
            }
        }
    }

};