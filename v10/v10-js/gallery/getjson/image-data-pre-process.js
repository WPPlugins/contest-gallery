cgJsClass.gallery.getJson.imageDataPreProcess = function(gid,data,isOpenedPage,processedFilesCounter,calledFromUpload,
                                                         newImageIdsArrayFromUpload,isCalledFromSameFunction,isCopyUploadToAnotherGallery){

    // deep cloning here for eventually debug
    cgJsData[gid].vars.imageDataPreProcess = jQuery.extend({}, data);

    if(calledFromUpload){

        cgJsData[gid].vars.searchInputCollectedIds = null;// so sorting is definitely reset then and all images will be opened

        // create empty rating data and save to dbjson for right processing!
        if(newImageIdsArrayFromUpload){
            var firstRealId = undefined;
            newImageIdsArrayFromUpload.forEach(function (realId){
                if(!firstRealId){firstRealId=realId;}
                cgJsData[gid].rateAndCommentNumbers[realId] = {};
                // has to be done after upload
                cgJsClass.gallery.vars.ratingAndCommentsProperties.forEach(function (property){
                    cgJsData[gid].rateAndCommentNumbers[realId][property] = 0;
                });
                // DO NOT REMOVE!!!!
                cgJsData[gid].vars.openedRealId = firstRealId;
                cgJsData[gid].vars.openedRealIdAfterUploadOrOnPageLoad = firstRealId;
            });
        }

        var tstamp = parseInt(new Date().getTime())/1000;
        cgJsClass.gallery.indexeddb.saveJsonSortValues(gid,cgJsData[gid].rateAndCommentNumbers,tstamp);

        if(cgJsData[gid].vars.showCategories){
            cgJsClass.gallery.categories.resetCategoriesCheckedStatusAfterUploadBeforeSorting(gid);
        }

        cgJsClass.gallery.function.general.tools.resetGallery(gid);

    }

    // then unset all not winner
    if(String(gid).indexOf('-w')>=0){

        cgJsData[gid].options.general.ShowOnlyUsersVotes = 0;
        cgJsData[gid].options.general.HideUntilVote = 0;
        cgJsData[gid].options.pro.MinusVote = 0;

        for(var index in data){
            if(!data.hasOwnProperty(index)){
                break;
            }
            if(data[index].Winner!=1){
                delete data[index];
            }
        }
    }

    if(newImageIdsArrayFromUpload){

        this.newImageIdsArrayFromUpload = newImageIdsArrayFromUpload;

        var sliderView = false;

        if(cgJsData[gid].vars.currentLook=='slider'){
            sliderView = true;
        }

        if(sliderView){
            cgJsData[gid].vars.mainCGdiv.find('#mainCGslider'+gid).addClass('cg_hide');
            cgJsData[gid].vars.mainCGdiv.find('#cgSliderRangeContainer'+gid).addClass('cg_hide');
            cgJsData[gid].vars.mainCGdiv.find('#cgLdsDualRingMainCGdivHide'+gid).removeClass('cg_hide');
        }

    }

    cgJsClass.gallery.function.general.tools.checkSetUserGalleryOptions(gid);
    cgJsClass.gallery.function.general.tools.checkIfSettingsRequiredInFullWindow(gid);

    if(calledFromUpload){
        cgJsClass.gallery.vars.isSortingDataAvailable = false;
    }

    var onlyLoggedInUserImages = false;
    if(typeof cgJsData[gid].wpUserImageIds != 'undefined'){// then is only user gallery!!!!!
        onlyLoggedInUserImages = true;
        if(newImageIdsArrayFromUpload){
            newImageIdsArrayFromUpload.forEach(function (id) {
                cgJsData[gid].wpUserImageIds.push(id);
            });
            cgJsData[gid].vars.imageDataLength = cgJsData[gid].wpUserImageIds.length;
        }
    }

    cgJsData[gid].vars.categoriesImagesCount = {};

    for(var index in data){

        if(!data.hasOwnProperty(index)){
            break;
        }

        // prüfen ob genug properties vorhanden sind zur weiter verarbeitung
        // ansonsten rauslöschen da folge fehler entstehen können
        // eventuell wurde bei speicherung nicht alle files komplett verarbeitet
        if(Object.keys(data[index]).length<15){
            delete data[index];
            continue;
        }

        // bei einem kaputten index
        if(index==''){
            delete data[index];
            continue;
        }

        // remove categories which should not be displayed
        if(cgJsData[gid].vars.showCategories){

            var realId = index;

            if(cgJsClass.gallery.categories.checkIfCanBeAddedToCategoriesCount(gid,realId)){// add only user images to count

                var category = data[index].Category;

                if(typeof category == 'undefined'){
                    category = 0;
                    data[index].Category = 0;
                }else if(cgJsData[gid].vars.existingCategories.indexOf(parseInt(category))=='-1'){//if from some unexsting category then correct it here and set to 0, Important parseInt: because indexOf compare type always!
                    category = 0;
                    data[index].Category = 0;
                }

                if(!cgJsData[gid].vars.categoriesImagesCount[category]){
                    cgJsData[gid].vars.categoriesImagesCount[category] = 1;
                }else{
                    cgJsData[gid].vars.categoriesImagesCount[category] = cgJsData[gid].vars.categoriesImagesCount[category]+1;
                }

                var showInGallery = false;

                for(var categoriesIndex in cgJsData[gid].vars.categories){

                    if(!cgJsData[gid].vars.categories.hasOwnProperty(categoriesIndex)){
                        break;
                    }
                    if(cgJsData[gid].vars.categories[categoriesIndex].id==category || (cgJsData[gid].options.pro.ShowOther==1 && category==0)){
                        showInGallery = true;
                    }

                }

                if(showInGallery==false){
                    delete data[index];
                    continue;
                }

            }

        }

        // remove categories which should not be displayed --- END

        // check if is in user image ids array
        if(onlyLoggedInUserImages){

            if(newImageIdsArrayFromUpload){
                if(cgJsData[gid].wpUserImageIds.indexOf(index)===-1 && newImageIdsArrayFromUpload.indexOf(index)===-1){
                    delete data[index];
                    continue;
                }
            }else{
                if(cgJsData[gid].wpUserImageIds.indexOf(index)===-1){
                    delete data[index];
                    continue;
                }
            }

        }

        // set real id here, was not set in php
        data[index]['id'] = index;

    }

    cgJsClass.gallery.categories.addCategoriesImagesCount(gid);

    cgJsData[gid].vars.imageDataLengthAfterPreProcess = Object.keys(data).length;

    // then must be first file added
    if(calledFromUpload && (!cgJsData[gid].vars.rawData || Object.keys(cgJsData[gid].vars.rawData).length==0)){
        cgJsData[gid].vars.rawData = data;
        cgJsData[gid].vars.rawDataPreProcessed = jQuery.extend(true,{}, data);
    }

    //rawData can be set already here
    if(calledFromUpload){// then rawData and rawDataPreprocessed already exists
        for(realId in data){if(!data.hasOwnProperty(realId)){break;}
            if(!cgJsData[gid].vars.rawData[realId]){
                cgJsData[gid].vars.rawData[realId] = data[realId];
                cgJsData[gid].vars.rawDataPreProcessed[realId] = jQuery.extend(true,{}, data[realId]);
            }
        }
    }

    if(!cgJsData[gid].vars.rawDataPreProcessed){
        cgJsData[gid].vars.rawData = data;
    }

    if(!cgJsData[gid].vars.queryDataArrayDone){
        for(realId in cgJsData[gid].vars.queryDataArray){
            if(!cgJsData[gid].vars.queryDataArray.hasOwnProperty(realId)){
                break;
            }
            if(cgJsData[gid].vars.queryDataArray[realId].Exif && cgJsData[gid].vars.rawData && cgJsData[gid].vars.rawData[realId]){
                cgJsData[gid].vars.rawData[realId].Exif = cgJsData[gid].vars.queryDataArray[realId].Exif;
            }
            if(cgJsData[gid].vars.queryDataArray[realId].MultipleFiles &&  cgJsData[gid].vars.rawData && cgJsData[gid].vars.rawData[realId]){
                cgJsData[gid].vars.rawData[realId].MultipleFilesParsed = cgJsData[gid].vars.queryDataArray[realId].MultipleFiles;
            }
        }
        cgJsData[gid].vars.queryDataArrayDone = true;
    }

    if(!cgJsData[gid].vars.rawDataPreProcessed){
        cgJsData[gid].vars.rawDataPreProcessed = jQuery.extend(true,{}, data);
        //console.log('cgJsData[gid].vars.rawDataPreProcessed')
        //console.log(cgJsData[gid].vars.rawDataPreProcessed)
    }

    if(!cgJsData[gid].vars.setSelectedFileDataIfMultipleFilesOrExifDone || calledFromUpload){
        for(realId in cgJsData[gid].vars.rawData){
            if(!cgJsData[gid].vars.rawData.hasOwnProperty(realId)){
                break;
            }
            cgJsClass.gallery.views.singleViewFunctions.setSelectedFileDataIfMultipleFilesOrExif(gid,realId);
        }
        cgJsData[gid].vars.setSelectedFileDataIfMultipleFilesOrExifDone = true;
    }

    if(!cgJsData[gid].vars.imageDataLengthAfterPreProcess){
        cgJsClass.gallery.getJson.checkCheckControlElements(gid);
        cgJsClass.gallery.getJson.showTextUntilAnImageAdded(gid);
        return;
    }

    if(calledFromUpload){// createImageUrl have to be done here after raw data is processed

        cgJsClass.gallery.views.singleView.createImageUrl(gid,cgJsData[gid].vars.openedRealId);
        if(cgJsClass.gallery.vars.fullwindow){
            //cgJsClass.gallery.views.fullwindow.closeFunction(gid);
        }

        // then can be reopened again if full window
        if(cgJsData[gid].vars.currentLook=='blog'){
            cgJsClass.gallery.blogLogic.reset(gid);
        }
        // falls ein Bild geöffnet ist, muss alles zurückgesetzt werden!!!!
        if(cgJsData[gid].vars.openedRealId>0){
            cgJsClass.gallery.views.close(gid);
        }

    }

    var imageDataPassedArgumentsWithoutIsDoNotCheckSortValues= [gid,data,calledFromUpload,processedFilesCounter,isOpenedPage,isCopyUploadToAnotherGallery,newImageIdsArrayFromUpload];

    // new! Since 09 July 2020!
    // this has to be done after sorting is setted above!
    // sort values firsT!!! Then data will be get, and better for processing with many images!!!
    if(isOpenedPage){// then check if values have to be sorted
        cgJsClass.gallery.sorting.reset(gid,true);
        cgJsClass.gallery.getJson.getSortValuesTstamp(gid,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,newImageIdsArrayFromUpload);
    }else if(calledFromUpload){
        cgJsClass.gallery.vars.isSortingDataAvailable = true;// can be set here also for true then, at onOpenedPage will be set in sort.js
        cgJsClass.gallery.sorting.reset(gid,true);
        //debugger
        cgJsClass.gallery.getJson.imageData(gid,data,calledFromUpload,processedFilesCounter,isOpenedPage,isCopyUploadToAnotherGallery,newImageIdsArrayFromUpload);
    }else{
        cgJsClass.gallery.getJson.imageData(gid,data,calledFromUpload,processedFilesCounter,isOpenedPage,isCopyUploadToAnotherGallery,newImageIdsArrayFromUpload);
    }

    // then must be from upload and all galleries with same real gallery id have to be actualized
    // check if further galleries exists which have to be update user or normal, both ways
    if(calledFromUpload && !isCalledFromSameFunction){
        if(String(gid).indexOf('-u')>=0){// then must be user gallery, check for normal gallery then
            var gidToCheck = gid.split('-u')[0];
            // then gallery must be existing
            if(cgJsData[gidToCheck]){
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
            // check if no voting gallery exists
            var gidToCheck = gid.split('-u')[0]+'-nv';
            // then gallery must be existing
            if(cgJsData[gidToCheck]){
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
            // check if winner gallery exists
            var gidToCheck = gid.split('-u')[0]+'-w';
            // then gallery must be existing
            if(cgJsData[gidToCheck] && false){// then must be winner gallery, not required to check for that one

                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
        }
        else if(String(gid).indexOf('-nv')>=0){// then must be no voting gallery, check for normal gallery then
            var gidToCheck = gid.split('-nv')[0];
            // then gallery must be existing
            if(cgJsData[gidToCheck]){
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
            // check if no voting gallery exists
            var gidToCheck = gid.split('-nv')[0]+'-u';
            // then gallery must be existing
            if(cgJsData[gidToCheck] && cgJsClass.gallery.vars.isLoggedIn){// do only if user is logged in
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
            // check if winner gallery exists
            var gidToCheck = gid.split('-nv')[0]+'-w';
            // then gallery must be existing
            if(cgJsData[gidToCheck] && false){// then must be winner gallery, not required to check for that one
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
        }
        else if(String(gid).indexOf('-w')>=0){
            var gidToCheck = gid.split('-w')[0];
            // then gallery must be existing
            if(cgJsData[gidToCheck]){
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
            // check if no voting gallery exists
            var gidToCheck = gid.split('-w')[0]+'-u';
            // then gallery must be existing
            if(cgJsData[gidToCheck] && cgJsClass.gallery.vars.isLoggedIn){// do only if user is logged in
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
            // check if no voting gallery exists
            var gidToCheck = gid.split('-w')[0]+'-nv';
            // then gallery must be existing
            if(cgJsData[gidToCheck]){
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
        }
        else if(String(gid).indexOf('-u')==-1 && String(gid).indexOf('-nv')==-1 && String(gid).indexOf('-w')==-1){// then must be normal gallery, check for user gallery then
            var gidToCheck = gid+'-u';
            // then gallery must be existing
            if(cgJsData[gidToCheck] && cgJsClass.gallery.vars.isLoggedIn){// do only if user is logged in
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
            // check if no voting gallery exists
            var gidToCheck = gid+'-nv';
            if(cgJsData[gidToCheck]){
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
            // check if winner gallery exists
            var gidToCheck = gid+'-w';
            if(cgJsData[gidToCheck] && false){// then must be winner gallery, not required to check for that one
                cgJsClass.gallery.views.close(gidToCheck);
                cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing(gidToCheck,processedFilesCounter,newImageIdsArrayFromUpload,true);// false here important to preserve iteration!!!
            }
        }
    }

}