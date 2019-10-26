// Reihenfolge der Funktionen beachten!!!
cgJsClass.gallery.rating.setStars = function(average,gid){

    // pauschal alle auf off setzen am Anfang

    var stars = {};

    stars.star1 = 'cg_gallery_rating_div_one_star_off';
    stars.star2 = 'cg_gallery_rating_div_one_star_off';
    stars.star3 = 'cg_gallery_rating_div_one_star_off';
    stars.star4 = 'cg_gallery_rating_div_one_star_off';
    stars.star5 = 'cg_gallery_rating_div_one_star_off';

    if(average>=1){stars.star1 = 'cg_gallery_rating_div_one_star_on'}
    if(average>=1.5){stars.star2 = 'cg_gallery_rating_div_one_star_on';}
    if(average>=2.5){stars.star3 = 'cg_gallery_rating_div_one_star_on';}
    if(average>=3.5){stars.star4 = 'cg_gallery_rating_div_one_star_on';}
    if(average>=4.5){stars.star5 = 'cg_gallery_rating_div_one_star_on';}

    return stars;

};
cgJsClass.gallery.rating.generateRatingDiv = function(realId,countR,imageObject,firstLoad,gid,stars){

    var userVoted = false;

    if(typeof cgJsData[gid].cgJsCountRuser[realId] != 'undefined'){
        if(cgJsData[gid].cgJsCountRuser[realId] > 0){
            userVoted = true;
        }
    }


    if(firstLoad == false){

        cgJsClass.gallery.dynamicOptions.setNewCountToMainImageArray(realId,'CountR',countR,gid);
    }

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

    if(cgJsData[gid].options.pro.MinusVote==1 && userVoted){
        var cg_rate_minus = '<div data-cg_rate_star_id="' + realId + '" class="cg_rate_minus" data-cg-gid="' + gid + '"></div>';
    }else{
        var cg_rate_minus = '';
    }

    var ratingDivChild = jQuery('<div class="cg_gallery_rating_div_star">' +
        '<div data-cg_rate_star="1" data-cg-gid="' + gid + '"  class="cg_rate_star cg_rate_star_five_star cg_gallery_rating_div_star_one_star '+ stars.star1 +' '+cg_rate_out_gallery_disallowed+'" data-cg_rate_star_id="' + realId + '"></div>' +
        '<div data-cg_rate_star="2" data-cg-gid="' + gid + '" class="cg_rate_star cg_rate_star_five_star cg_gallery_rating_div_star_one_star '+ stars.star2 +' '+cg_rate_out_gallery_disallowed+'" data-cg_rate_star_id="' + realId + '"></div>' +
        '<div data-cg_rate_star="3" data-cg-gid="' + gid + '" class="cg_rate_star cg_rate_star_five_star cg_gallery_rating_div_star_one_star '+ stars.star3 +' '+cg_rate_out_gallery_disallowed+'" data-cg_rate_star_id="' + realId + '"></div>' +
        '<div data-cg_rate_star="4" data-cg-gid="' + gid + '" class="cg_rate_star cg_rate_star_five_star cg_gallery_rating_div_star_one_star '+ stars.star4 +' '+cg_rate_out_gallery_disallowed+'" data-cg_rate_star_id="' + realId + '"></div>' +
        '<div data-cg_rate_star="5" data-cg-gid="' + gid + '" class="cg_rate_star cg_rate_star_five_star cg_gallery_rating_div_star_one_star '+ stars.star5 +' '+cg_rate_out_gallery_disallowed+'" data-cg_rate_star_id="' + realId + '"></div>' +
        '</div>' +
        '<div id="rating_cg-' + realId + '" class="cg_gallery_rating_div_count">' + countR + '</div>' +
        cg_rate_minus);



    if(firstLoad == true){

        var ratingDiv = '<div class="cg_gallery_rating_div" id="cg_gallery_rating_div' + realId + '">' +
            '<div class="cg_gallery_rating_div_child '+position+'" id="cg_gallery_rating_div_child' + realId + '">' +
            '</div>'+
            '</div>';
        imageObject.find('.cg_gallery_info').append(ratingDiv);
        imageObject.find('.cg_gallery_rating_div_child').removeClass('cg-lds-dual-ring-star-loading').append(ratingDivChild);
    }
    else{

        imageObject.find('.cg_gallery_rating_div_child').empty().removeClass('cg-lds-dual-ring-star-loading').append(ratingDivChild);

        var cgCenterDiv = cgJsData[gid].vars.cgCenterDiv;
        if(cgCenterDiv.is(':visible')){

            if(cgJsData[gid].vars.openedRealId==realId){
                cgCenterDiv.find('#cgCenterImageRatingDiv'+gid).empty();
                imageObject.find('.cg_gallery_rating_div').clone().appendTo(cgCenterDiv.find('#cgCenterImageRatingDiv'+gid));
                cgCenterDiv.find('.cg_rate_star').removeClass('cg_rate_out_gallery_disallowed cg-lds-dual-ring-star-loading');
            }

        }

    }

};
cgJsClass.gallery.rating.setRatingFiveStar = function (realId, addVoteR,ratingAdd,firstLoad,gid,allVotesUsed,VotesInTimeExceeded) {

    if(typeof cgJsData[gid].cgJsCountRuser[realId]  == 'undefined' && addVoteR>0) {
        cgJsData[gid].cgJsCountRuser[realId]=1;
        cgJsData[gid].cgJsRatingUser[realId]=ratingAdd;
    }else if(cgJsData[gid].cgJsCountRuser[realId] == 0 && addVoteR>0){
        cgJsData[gid].cgJsCountRuser[realId]=1;
        cgJsData[gid].cgJsRatingUser[realId]=ratingAdd;
    }

    var imageObject = cgJsData[gid].imageObject[realId];
    var data = cgJsData[gid].rating[realId];
    var CheckLogin = cgJsData[gid].options.general.CheckLogin; // allow only registred uses to vote

    data.CountR = parseInt(data.CountR) + addVoteR;
    data.Rating = parseInt(data.Rating)+ ratingAdd;
    var average = (data.Rating)/data.CountR;
    if(isNaN(average)){
        average = 0;
    }

    if(cgJsData[gid].options.general.HideUntilVote==1 && allVotesUsed==true){
        var stars = cgJsClass.gallery.rating.setStars(average,gid);
        if(average>0){
            var countRtoSet = data.CountR;
        }else{
            var countRtoSet = '';
        }
        jQuery(cgJsClass.gallery.rating.generateRatingDiv(realId,countRtoSet,imageObject,false,gid,stars));


        if(VotesInTimeExceeded===true){
            cgJsClass.gallery.function.message.show(cgJsData[gid].options.pro.VotesInTimeIntervalAlertMessage);
        }

        return;
    }

    if (cgJsData[gid].options.general.HideUntilVote == 1){


        if (typeof cgJsData[gid].cgJsCountRuser[realId] == 'undefined') {
            var stars = cgJsClass.gallery.rating.setStars(0,gid);
            jQuery(cgJsClass.gallery.rating.generateRatingDiv(realId,'',imageObject,firstLoad,gid,stars));
        }
        else{
            if (cgJsData[gid].cgJsCountRuser[realId] == 0) {// passiert wenn ShowOnlyUserVotes an ist
                var stars = cgJsClass.gallery.rating.setStars(0,gid);
                jQuery(cgJsClass.gallery.rating.generateRatingDiv(realId,'',imageObject,firstLoad,gid,stars));
            }else{
                var stars = cgJsClass.gallery.rating.setStars(average,gid);
                jQuery(cgJsClass.gallery.rating.generateRatingDiv(realId,data.CountR,imageObject,firstLoad,gid,stars));
            }
        }

    }else{
        if (data.CountR < 1){
            var stars = cgJsClass.gallery.rating.setStars(0,gid);
            jQuery(cgJsClass.gallery.rating.generateRatingDiv(realId,0,imageObject,firstLoad,gid,stars));
        }
        else{
            var stars = cgJsClass.gallery.rating.setStars(average,gid);
            cgJsClass.gallery.rating.generateRatingDiv(realId,data.CountR,imageObject,firstLoad,gid,stars);
        }
    }

    if(VotesInTimeExceeded===true){
        cgJsClass.gallery.function.message.show(cgJsData[gid].options.pro.VotesInTimeIntervalAlertMessage);
    }

};
