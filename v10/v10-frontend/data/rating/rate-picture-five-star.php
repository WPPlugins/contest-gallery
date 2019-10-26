<?php
if(!defined('ABSPATH')){exit;}

$galeryID = intval($_REQUEST['gid']);
$pictureID = intval($_REQUEST['pid']);
$rateValue = intval($_REQUEST['value']);
$minusVoteNow = intval($_REQUEST['minusVoteNow']);


/*error_reporting(E_ALL);
ini_set('display_errors', 'On');
ini_set('error_reporting', E_ALL);*/
//$testLala = $_POST['lala'];

//------------------------------------------------------------
// ----------------------------------------------------------- Bilder bewerten ----------------------------------------------------------
//------------------------------------------------------------


$tablename = $wpdb->prefix ."contest_gal1ery";
$tablenameIP = $wpdb->prefix ."contest_gal1ery_ip";
$tablenameOptions = $wpdb->prefix ."contest_gal1ery_options";
$tablename_pro_options = $wpdb->prefix . "contest_gal1ery_pro_options";

$wp_upload_dir = wp_upload_dir();
$options = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-options.json';
$fp = fopen($options, 'r');
$options =json_decode(fread($fp,filesize($options)),true);
fclose($fp);


$jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/image-data/image-data-'.$pictureID.'.json';
$fp = fopen($jsonFile, 'r');
$ratingFileData =json_decode(fread($fp,filesize($jsonFile)),true);
fclose($fp);


if (($rateValue>5 or $rateValue<1) && $minusVoteNow==0){
    echo "Please do not manipulate!<br/>";
}
else {

    if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
        $userIP = $_SERVER['HTTP_CLIENT_IP'];
    } else if (!empty($_SERVER['REMOTE_ADDR'])) {
        $userIP = $_SERVER['REMOTE_ADDR'];
    }
    else{
        $userIP = $_SERVER['HTTP_X_FORWARDED_FOR'];
    }

    // $getOptions = $wpdb->get_row( "SELECT AllowGalleryScript, CheckLogin, AllowRating, ShowOnlyUsersVotes, IpBlock, VotesPerUser, HideUntilVote, RatingOutGallery, ContestEnd, ContestEndTime FROM $tablenameOptions WHERE id = '$galeryID'" );
    $ShowOnlyUsersVotes = $options['general']['ShowOnlyUsersVotes'];
    $CheckLogin = $options['general']['CheckLogin'];
    $CheckIp= (!empty($options['general']['CheckIp'])) ? 1 : 0;
    $CheckCookie = (!empty($options['general']['CheckCookie'])) ? 1 : 0;
    $CheckCookieAlertMessage = (!empty($options['general']['CheckCookieAlertMessage'])) ? $options['general']['CheckCookieAlertMessage'] : 'Please allow cookies and reload the page to be able to vote.';
    $AllowRating = $options['general']['AllowRating'];
    $IpBlock = $options['general']['IpBlock'];// ATTENTION! IpBlock means show only vote per Picture Configuration
    $VotesPerUser = $options['general']['VotesPerUser'];
    $HideUntilVote = $options['general']['HideUntilVote'];
    $RatingOutGallery = $options['general']['RatingOutGallery'];
    $ContestEnd = $options['general']['ContestEnd'];
    $ContestEndTime = $options['general']['ContestEndTime'];
    $MinusVote = $options['pro']['MinusVote'];
    $VotesInTime = $options['pro']['VotesInTime'];
    $VotesInTimeQuantity = $options['pro']['VotesInTimeQuantity'];
    $VotesInTimeIntervalSeconds = $options['pro']['VotesInTimeIntervalSeconds'];
    $countVotesOfUserPerGallery = 0;


    $cookieVotingJustActivated = false;


    $OptionSet = '';

    if($CheckLogin==1){
        $OptionSet = 'CheckLogin';
    }else if($CheckCookie==1){
        $OptionSet = 'CheckCookie';
    }else if($CheckIp==1){
        $OptionSet = 'CheckIp';
    }else{
        $OptionSet = 'CheckIp';
    }


    if((time()>=$ContestEndTime && $ContestEnd==1) OR $ContestEnd==2){
        $ContestEnd = 2;// photo contest will be ended this way
        ?>
        <script>

            var ContestEndTimeFromPhp = <?php echo json_encode($ContestEndTime);?>;
            var ContestEnd = <?php echo json_encode($ContestEnd);?>;
            var gid = <?php echo json_encode($galeryID);?>;
            var pictureID = <?php echo json_encode($pictureID);?>;

            cgJsClass.gallery.function.general.time.photoContestEndTimeCheck(gid,ContestEndTimeFromPhp,ContestEnd);
            cgJsClass.gallery.rating.setRatingFiveStar(pictureID,0,0,false,gid);

        </script>
        <?php

        return;
    }


    if($CheckCookie==1) {
        if(!isset($_COOKIE['contest-gal1ery-'.$galeryID.'-voting'])) {

            ?>
            <script>

                var ContestEndTimeFromPhp = <?php echo json_encode($ContestEndTime);?>;
                var ContestEnd = <?php echo json_encode($ContestEnd);?>;
                var gid = <?php echo json_encode($galeryID);?>;
                var pictureID = <?php echo json_encode($pictureID);?>;
                var CheckCookieAlertMessage = <?php echo json_encode($CheckCookieAlertMessage);?>;

                cgJsData[gid].vars.cookieVotingId = <?php echo json_encode(md5(uniqid('cg',true))); ?>;

                var cookieName = <?php echo json_encode('contest-gal1ery-'.$galeryID.'-voting');?>;
                cgJsClass.gallery.dynamicOptions.setCookie(gid,cookieName);
                var cookie = cgJsClass.gallery.dynamicOptions.getCookie(cookieName);

                if(!cookie){
                    cgJsClass.gallery.function.message.show(CheckCookieAlertMessage);
                    cgJsClass.gallery.rating.setRatingFiveStar(pictureID,0,0,false,gid);
                    cgJsClass.gallery.vars.cookiesNotAllowed = true;
                }


            </script>

            <?php

        }
    }

    if(is_user_logged_in()){
        $wpUserId = get_current_user_id();
    }
    else{
        $wpUserId=0;
    }

    $getRatingPicture = 0;
    $countVotesOfUserPerGallery = 0;
    $CookieId = '';
    if(isset($_COOKIE['contest-gal1ery-'.$galeryID.'-voting']) && $options['general']['CheckCookie'] == 1) {
        $CookieId = $_COOKIE['contest-gal1ery-'.$galeryID.'-voting'];
    }

    // Sowohl Rating mit 5 Sternen wie auch Rating mit 1 Stern sollen von einander getrennt behandelt werden.
    // Deswegen die Abfragen mit if AllowRating ....
    if ($CheckLogin == 1)
    {
        if(is_user_logged_in()){
            $getRatingPicture = $wpdb->get_var( $wpdb->prepare(
                "
			SELECT COUNT(*) AS NumberOfRows
			FROM $tablenameIP
			WHERE pid = %d and GalleryID = %d and WpUserId = %s and Rating > %s
		",
                $pictureID,$galeryID,$wpUserId,0
            ) );
        }
    }
    else if ($CheckCookie == 1)
    {
        if(isset($_COOKIE['contest-gal1ery-'.$galeryID.'-voting'])) {

            $getRatingPicture = $wpdb->get_var( $wpdb->prepare(
                "
                SELECT COUNT(*) AS NumberOfRows
                FROM $tablenameIP 
                WHERE pid = %d and GalleryID = %d and CookieId = %s and Rating > %s
            ",
                $pictureID,$galeryID,$CookieId,0
            ) );

        }
    }
    else
    {
        $getRatingPicture = $wpdb->get_var( $wpdb->prepare(
            "
            SELECT COUNT(*) AS NumberOfRows
            FROM $tablenameIP 
            WHERE pid = %d and GalleryID = %d and IP = %s and Rating > %s
        ",
            $pictureID,$galeryID,$userIP,0
        ) );
    }

    if($VotesPerUser!=0 AND $VotesPerUser!=''){

        if ($CheckLogin == 1)
        {
            if(is_user_logged_in()){
                $countVotesOfUserPerGallery = $wpdb->get_var( $wpdb->prepare(
                    "
						SELECT COUNT(*) AS NumberOfRows
						FROM $tablenameIP 
						WHERE GalleryID = %d and WpUserId = %s and Rating > %d
					",
                    $galeryID,$wpUserId,0
                ) );
            }
        }
        else if ($CheckCookie == 1)
        {
            if(isset($_COOKIE['contest-gal1ery-'.$galeryID.'-voting'])) {
                $countVotesOfUserPerGallery = $wpdb->get_var( $wpdb->prepare(
                    "
						SELECT COUNT(*) AS NumberOfRows
						FROM $tablenameIP 
						WHERE GalleryID = %d and CookieId = %s and Rating > %d
					",
                    $galeryID,$CookieId,0
                ) );
            }
        }else{
            $countVotesOfUserPerGallery = $wpdb->get_var( $wpdb->prepare(
                "
						SELECT COUNT(*) AS NumberOfRows
						FROM $tablenameIP 
						WHERE GalleryID = %d and IP = %s and Rating > %d
					",
                $galeryID,$userIP,0
            ) );
        }

    }


    $allVotesUsed = 0;
    if(($countVotesOfUserPerGallery >= $VotesPerUser) && ($VotesPerUser!=0)){
        $allVotesUsed = 1;
    }

    $Tstamp = time();

    $VotesUserInTstamp = 0;


    if($MinusVote == 1 && !empty($minusVoteNow)){

        $lastVotedIpRow = 0;
    if($CheckLogin){
        if(is_user_logged_in()){
            $lastVotedIpRow = $wpdb->get_row( "SELECT id, Rating FROM $tablenameIP WHERE Rating >= '1' && WpUserId = '$wpUserId' && GalleryID = '$galeryID' && pid = '$pictureID' ORDER BY id DESC LIMIT 1" );
        }
    }else if($CheckCookie){
        if(isset($_COOKIE['contest-gal1ery-'.$galeryID.'-voting'])) {
            $lastVotedIpRow = $wpdb->get_row( "SELECT id, Rating FROM $tablenameIP WHERE Rating >= '1' && CookieId = '$CookieId' && GalleryID = '$galeryID' && pid = '$pictureID' ORDER BY id DESC LIMIT 1" );
        }
    }
    else{
        $lastVotedIpRow = $wpdb->get_row( "SELECT id, Rating FROM $tablenameIP WHERE Rating >= '1' && IP = '$userIP' && GalleryID = '$galeryID' && pid = '$pictureID' ORDER BY id DESC LIMIT 1" );
    }

        $wpdb->delete( $tablenameIP, array( 'id' => $lastVotedIpRow->id ), array( '%d' ) );

        $countR = intval($ratingFileData['CountR'])-1;
        $Rating = intval($ratingFileData['Rating'])-intval($lastVotedIpRow->Rating);
        $ratingFileData['CountR'] = $countR;

        $fp = fopen($jsonFile, 'w');
        $ratingFileData['CountR'] = intval($countR);
        $ratingFileData['Rating'] = $Rating;
        fwrite($fp,json_encode($ratingFileData));
        fclose($fp);

        // update main table
        $wpdb->update(
            "$tablename",
            array('CountR' => $countR,'Rating' => $Rating),
            array('id' => $pictureID),
            array('%d','%d'),
            array('%d')
        );

        ?>
        <script>

            var ContestEndTimeFromPhp = <?php echo json_encode($ContestEndTime);?>;
            var gid = <?php echo json_encode($galeryID);?>;
            var ContestEnd = <?php echo json_encode($ContestEnd);?>;
            var pictureID = <?php echo json_encode($pictureID);?>;

            if(cgJsClass.gallery.function.general.time.photoContestEndTimeCheck(gid,ContestEndTimeFromPhp,ContestEnd)==true){
                var Rating = <?php echo json_encode($lastVotedIpRow->Rating);?>;
                Rating = parseInt(Rating);

                if(typeof cgJsData[gid].cgJsCountRuser[pictureID] != 'undefined'){
                    if(cgJsData[gid].cgJsCountRuser[pictureID] > 0){
                        var countR = parseInt(cgJsData[gid].cgJsCountRuser[pictureID])-1;
                        cgJsData[gid].cgJsCountRuser[pictureID] = countR;
                    }
                }

                cgJsClass.gallery.rating.setRatingFiveStar(pictureID,-1,-Rating,false,gid);

            }else{
                cgJsClass.gallery.rating.setRatingFiveStar(pictureID,0,0,false,gid);
            }


        </script>
        <?php

        return;

    }

    if($VotesInTime == 1){

        $TstampToCompare = $Tstamp-$VotesInTimeIntervalSeconds;

        if($CheckLogin) {

            if (is_user_logged_in()) {
                $VotesUserInTstamp = $wpdb->get_var("SELECT COUNT(*) FROM $tablenameIP WHERE Tstamp > '$TstampToCompare' && WpUserId='$wpUserId' && GalleryID = '$galeryID' && Rating>='1'");
            }

        }else if($CheckCookie){
            if(isset($_COOKIE['contest-gal1ery-'.$galeryID.'-voting'])) {
                $VotesUserInTstamp = $wpdb->get_var( "SELECT COUNT(*) FROM $tablenameIP WHERE Tstamp > '$TstampToCompare' && CookieId='$CookieId' && GalleryID = '$galeryID' && Rating>='1'");
            }
        }else{
            $VotesUserInTstamp = $wpdb->get_var( "SELECT COUNT(*) FROM $tablenameIP WHERE Tstamp > '$TstampToCompare' && IP='$userIP' && GalleryID = '$galeryID' && Rating>='1'");
        }

        if(empty($VotesUserInTstamp)){
            $VotesUserInTstamp = 0;
        }

        if($VotesInTime == 1 && ($VotesUserInTstamp>=$VotesInTimeQuantity)){

            ?>
            <script>

                var ContestEndTimeFromPhp = <?php echo json_encode($ContestEndTime);?>;
                var gid = <?php echo json_encode($galeryID);?>;
                var ContestEnd = <?php echo json_encode($ContestEnd);?>;
                var pictureID = <?php echo json_encode($pictureID);?>;


                cgJsClass.gallery.rating.setRatingFiveStar(pictureID,0,0,false,gid,false,true);


            </script>
            <?php

            return;

        }

    }


    // THREE CASES HERE:
    // 1. One vote per picture
    // 2. All votes used
    // 3. No restrictions. Vote always.


    // ATTENTION!!! IpBlock means show only vote per Picture Configuration
    if (!empty($getRatingPicture) and $IpBlock==1){

        // One vote per picture case
        // Picture already rated!!!!

        ?>
        <script>

            var ContestEndTimeFromPhp = <?php echo json_encode($ContestEndTime);?>;
            var gid = <?php echo json_encode($galeryID);?>;
            var ContestEnd = <?php echo json_encode($ContestEnd);?>;
            var pictureID = <?php echo json_encode($pictureID);?>;

            cgJsClass.gallery.rating.setRatingFiveStar(pictureID,0,0,false,gid);
            cgJsClass.gallery.function.message.show(cgJsClass.gallery.language.YouHaveAlreadyVotedThisPicture);


        </script>
        <?php

    }
    else if (($countVotesOfUserPerGallery >= $VotesPerUser) && ($VotesPerUser!=0)){

        // All votes used case

        ?>
        <script>

            var ContestEndTimeFromPhp = <?php echo json_encode($ContestEndTime);?>;
            var gid = <?php echo json_encode($galeryID);?>;
            var ContestEnd = <?php echo json_encode($ContestEnd);?>;
            var pictureID = <?php echo json_encode($pictureID);?>;

            cgJsClass.gallery.rating.setRatingFiveStar(pictureID,0,0,false,gid,true);
            cgJsClass.gallery.function.message.show(cgJsClass.gallery.language.AllVotesUsed);
            cgJsData[gid].vars.allVotesUsed = 1;

        </script>
        <?php

    }
    else{

        // KANN NUR EINTRETEN WENN DIE OPTIONS GERADE GEÄNDERT WURDEN UND KEIN SEITENRELOAD STATTFAND
        // ES SOLL NICHT VERARBEITET WERDEN WEIL ES SEIN KÖNNTE DAS COOKIES BEIM NUTZER GAR NICHT ERLAUBT WAREN,
        if($CheckCookie==1) {
            if(!isset($_COOKIE['contest-gal1ery-'.$galeryID.'-voting'])) {
                //  return;
                $cookieVotingJustActivated = true;
            }
        }

        // vote done!!! Save and forward
        $VoteDate = date('d-M-Y H:i:s', $Tstamp);

        // speichern in der IP Tabelle
        $wpdb->query( $wpdb->prepare(
            "
					INSERT INTO $tablenameIP
					( id, IP, GalleryID, pid, Rating, RatingS,WpUserId,VoteDate,Tstamp,OptionSet,CookieId)
					VALUES ( %s,%s,%d,%d,%d,%d,%d,%s,%d,%s,%s )
				",
            '',$userIP,$galeryID,$pictureID,$rateValue,0,$wpUserId,$VoteDate,$Tstamp,$OptionSet,$CookieId
        ) );


        // speichern in der Haupttabelle und im File

        $countR = intval($ratingFileData['CountR'])+1;
        $rating = intval($ratingFileData['Rating'])+intval($rateValue);

        // update main table
        $wpdb->update(
            "$tablename",
            array('CountR' => $countR,'Rating' => $rating),
            array('id' => $pictureID),
            array('%d'),
            array('%d')
        );

        $fp = fopen($jsonFile, 'w');
        $ratingFileData['CountR'] = intval($countR);
        $ratingFileData['Rating'] = intval($rating);
        fwrite($fp,json_encode($ratingFileData));
        fclose($fp);

        ?>
        <script>

            var ContestEndTimeFromPhp = <?php echo json_encode($ContestEndTime);?>;
            var gid = <?php echo json_encode($galeryID);?>;
            var ContestEnd = <?php echo json_encode($ContestEnd);?>;
            var pictureID = <?php echo json_encode($pictureID);?>;
            var cookieVotingJustActivated = <?php echo json_encode($cookieVotingJustActivated);?>;

            if(!cookieVotingJustActivated){
                var rateValue = <?php echo json_encode($rateValue);?>;

                if(typeof cgJsData[gid].cgJsCountRuser[pictureID] == 'undefined'){
                    cgJsData[gid].cgJsCountRuser[pictureID] = 1;
                }else{
                    cgJsData[gid].cgJsCountRuser[pictureID] = parseInt(cgJsData[gid].cgJsCountRuser[pictureID])+1;
                }

                cgJsData[gid].lastVotedUserImageId = pictureID;
                cgJsClass.gallery.rating.setRatingFiveStar(pictureID,1,parseInt(rateValue),false,gid,false);
            }else{
                cgJsClass.gallery.rating.setRatingFiveStar(pictureID,0,0,false,gid);
                cgJsClass.gallery.function.message.show('Check Cookie voting activated');
            }



        </script>
        <?php


    }

}


?>