cgJsClass.gallery.rating.countSuserVotedAnImage = function(gid,realId){
    var userVoted = false;

    if(typeof cgJsData[gid].cgJsCountSuser[realId] != 'undefined'){
        if(cgJsData[gid].cgJsCountSuser[realId] > 0){
            userVoted = true;
        }
    }

    return userVoted;
};
cgJsClass.gallery.rating.generateRatingDivOneStar = function (realId,countS,firstLoad,gid) {

    var imageObject = cgJsData[gid].imageObject[realId];

    var userVoted = cgJsClass.gallery.rating.countSuserVotedAnImage(gid,realId);

    var position = '';

    if(cgJsData[gid].options.general.RatingOutGallery!='1'){
        var cg_rate_out_gallery_disallowed = 'cg_rate_out_gallery_disallowed';
    }else{
        var cg_rate_out_gallery_disallowed = '';

    }

    if(cgJsData[gid].options.visual['RatingPositionGallery']==2){
        position = 'cg_center';
    }

    if(cgJsData[gid].options.visual['RatingPositionGallery']==3){
        position = 'cg_right';
    }

    if (typeof firstLoad === 'undefined' || firstLoad == false) {

        if(countS>=1){
            var starLook = 'cg_gallery_rating_div_one_star_on';
        }else{
            var starLook = 'cg_gallery_rating_div_one_star_off';
        }

        var ratingDivChild =
            '<div data-cg_rate_star_id="' + realId + '" data-cg-gid="' + gid + '" class="cg_rate_star cg_gallery_rating_div_star cg_gallery_rating_div_star_one_star '+starLook+' '+cg_rate_out_gallery_disallowed+'">' +
            /*                '<img src="' + star + '" style="cursor:pointer;" class="cg_rate_star" id="cg_rate_star' + realId + '" data-cg_rate_star_id="' + realId + '">' +*/
            '</div><div id="rating_cg-' + realId + '" class="cg_gallery_rating_div_count">' + countS + '</div>'
        ;

        imageObject.find('.cg_gallery_rating_div_child').empty().removeClass('cg-lds-dual-ring-star-loading').append(ratingDivChild);


        if(cgJsData[gid].options.pro.MinusVote==1 && userVoted){
            imageObject.find('.cg_gallery_rating_div_child').find('.cg_rate_minus').remove();
            imageObject.find('.cg_gallery_rating_div_child').append('<div data-cg_rate_star_id="' + realId + '" class="cg_rate_minus" data-cg-gid="' + gid + '"></div>');
        }else{
            imageObject.find('.cg_gallery_rating_div_child').find('.cg_rate_minus').remove();
        }

        var cgCenterDiv = cgJsData[gid].vars.cgCenterDiv;
        if(cgCenterDiv.is(':visible')){

            if(cgJsData[gid].vars.openedRealId==realId){
                cgCenterDiv.find('#cgCenterImageRatingDiv'+gid).empty();
                imageObject.find('.cg_gallery_rating_div').clone().appendTo(cgCenterDiv.find('#cgCenterImageRatingDiv'+gid));
                cgCenterDiv.find('.cg_gallery_rating_div_star').removeClass('cg_rate_out_gallery_disallowed cg-lds-dual-ring-star-loading');
            }

        }

    }
    else{

        if(countS>=1){
            var starLook = 'cg_gallery_rating_div_one_star_on';
        }else{
            var starLook = 'cg_gallery_rating_div_one_star_off';
        }

        if(cgJsData[gid].options.pro.MinusVote==1 && userVoted){
            var cg_rate_minus = '<div data-cg_rate_star_id="' + realId + '" class="cg_rate_minus" data-cg-gid="' + gid + '"></div>';
        }else{
            var cg_rate_minus = '';
        }

        // hide until vote condition -- END
        var ratingDiv = '<div class="cg_gallery_rating_div" id="cg_gallery_rating_div' + realId + '">' +
            '<div class="cg_gallery_rating_div_child '+position+'" id="cg_gallery_rating_div_child' + realId + '">' +
            '<div data-cg_rate_star_id="' + realId + '" data-cg-gid="' + gid + '" class="cg_rate_star cg_gallery_rating_div_star cg_gallery_rating_div_star_one_star '+starLook+' '+cg_rate_out_gallery_disallowed+'">' +
            /*            '<img src="' + star + '" style="cursor:pointer;" class="cg_rate_star" id="cg_rate_star' + realId + '" data-cg_rate_star_id="' + realId + '">' +*/
            '</div><div id="rating_cg-' + realId + '" class="cg_gallery_rating_div_count">' + countS + '</div>' +
            cg_rate_minus+
            '</div>' +
            '</div>';
        imageObject.find('.cg_gallery_info').append(ratingDiv);

    }

};
cgJsClass.gallery.rating.setRatingOneStar = function (realId,addVoteS,firstLoad,gid,allVotesUsed,VotesInTimeExceeded) {

    if(typeof cgJsData[gid].cgJsCountSuser[realId]  == 'undefined' && addVoteS>0) {
        cgJsData[gid].cgJsCountSuser[realId]=1;
    }else if(cgJsData[gid].cgJsCountSuser[realId] == 0 && addVoteS>0){
        cgJsData[gid].cgJsCountSuser[realId]=1;
    }

    var data = cgJsData[gid].rating[realId];
    var CheckLogin = cgJsData[gid].options.general.CheckLogin; // allow only registered uses to vote
    var ShowOnlyUsersVotes = cgJsData[gid].options.general.ShowOnlyUsersVotes;

    data.CountS = parseInt(data.CountS) + addVoteS;

    // prüfen wozu das hier überhaupt da ist
/*    if(addVoteS>0){
        cgJsClass.gallery.dynamicOptions.setNewCountToMainImageArray(realId,'CountS',countS);
    }*/

    // damit sorting später klappt
    for(var key in cgJsData[gid].fullImageData){

        var firstKey = Object.keys(cgJsData[gid].fullImageData[key])[0];

        if(cgJsData[gid].fullImageData[key][firstKey]['id']==realId){
            cgJsData[gid].fullImageData[key][firstKey]['CountS'] = data.CountS;
            break;
        }

    }


    if(cgJsData[gid].options.general.HideUntilVote==1 && allVotesUsed==true){
        if(data.CountS>0){

            if(cgJsClass.gallery.rating.countSuserVotedAnImage(gid,realId)){
                if(ShowOnlyUsersVotes){
                    countStoSet = cgJsData[gid].cgJsCountSuser[realId];
                }else{
                    var countStoSet = data.CountS;
                }
            }else{
                var countStoSet = '';
            }

        }else{
            var countStoSet = '';
        }
        jQuery(cgJsClass.gallery.rating.generateRatingDivOneStar(realId,countStoSet,firstLoad,gid));
        if(VotesInTimeExceeded===true){
            cgJsClass.gallery.function.message.show(cgJsData[gid].options.pro.VotesInTimeIntervalAlertMessage);
            return;
        }
        return;
    }

    if (cgJsData[gid].options.general.HideUntilVote == 1){

        if (typeof cgJsData[gid].cgJsCountSuser[realId] == 'undefined') {
            jQuery(cgJsClass.gallery.rating.generateRatingDivOneStar(realId,'',firstLoad,gid));
        }
        else{
            if (cgJsData[gid].cgJsCountSuser[realId] == 0) {// passiert wenn ShowOnlyUserVotes an ist
                jQuery(cgJsClass.gallery.rating.generateRatingDivOneStar(realId,'',firstLoad,gid));
            }else{
                jQuery(cgJsClass.gallery.rating.generateRatingDivOneStar(realId,data.CountS,firstLoad,gid));
            }
        }

    }else{
        if (data.CountS < 1){
            jQuery(cgJsClass.gallery.rating.generateRatingDivOneStar(realId,0,firstLoad,gid));
        }
        else{
            cgJsClass.gallery.rating.generateRatingDivOneStar(realId,data.CountS,firstLoad,gid);
        }
    }

    if(VotesInTimeExceeded===true){
        cgJsClass.gallery.function.message.show(cgJsData[gid].options.pro.VotesInTimeIntervalAlertMessage);
    }


};
