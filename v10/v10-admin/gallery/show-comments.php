<?php

global $wpdb;
$tablename_comments = $wpdb->prefix . "contest_gal1ery_comments";
$tablename = $wpdb->prefix . "contest_gal1ery";
$tablenameOptions = $wpdb->prefix . "contest_gal1ery_options";
$tablename_pro_options = $wpdb->prefix . "contest_gal1ery_pro_options";

$table_posts = $wpdb->prefix."posts";
$table_wp_users = $wpdb->base_prefix."users";

$galeryNR=@$_GET['option_id'];
$pid=0;

if(!empty($_GET['id'])){
    $pid=$_GET['id'];
}

$GalleryName = $wpdb->get_var("SELECT GalleryName FROM $tablenameOptions WHERE id = '$galeryNR'");

if(empty($GalleryName)){
    $GalleryName = 'Contest Gallery';
}
$GalleryID = $galeryNR;
include(__DIR__."/../nav-menu.php");
include(__DIR__.'/../../../vars/general/emojis.php');

// SQL zum Ermitteln von allen Komments mit gesendeter picture id


		/*echo "<br>tablenameComments: $tablenameComments<br>";
		echo "<br>galeryID: $galeryID<br>";
		echo "<br>pictureID: $pictureID<br>";
		echo "<br>start: $start<br>";
		echo "<br>order: $order<br>";
		echo "<br>step: $step<br>"; */
		
// DATEN Löschen und exit	


				
						//		$updateCountC = "UPDATE $tablename SET CountC='0' WHERE id = '$pid'";
				//$wpdb->query($updateCountC);

	if (!empty($_POST['delete-comment'])) {

			//$deleteQuery = 'DELETE FROM ' . $tablename_comments . ' WHERE';
            $wp_upload_dir = wp_upload_dir();

            $jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryNR.'/json/image-comments/image-comments-'.$pid.'.json';
            $fp = fopen($jsonFile, 'r');
            $commentsArray = json_decode(fread($fp, filesize($jsonFile)),true);
            fclose($fp);

			foreach($_POST['delete-comment'] as $key => $value){

                    $deleteQuery = 'DELETE FROM ' . $tablename_comments . ' WHERE';
                    $deleteQuery .= ' id = %d';

                    $deleteParameters = '';
                    $deleteParameters .= $value;

                    $wpdb->query( $wpdb->prepare(
                        "
                            $deleteQuery
                        ",
                            $deleteParameters
                    ));

                    unset($commentsArray[$value]);
		
			}

            // set image data, das ganze gesammelte
            $jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryNR.'/json/image-comments/image-comments-'.$pid.'.json';
            $fp = fopen($jsonFile, 'w');
            fwrite($fp, json_encode($commentsArray));
            fclose($fp);

            $countCommentsSQL = $wpdb->get_var( $wpdb->prepare(
            "
                SELECT COUNT(1)
                FROM $tablename_comments 
                WHERE pid = %d
            ",
            $pid
            ) );


            $wpdb->update(
            "$tablename",
            array('CountC' => $countCommentsSQL),
            array('id' => $pid),
            array('%d'),
            array('%d')
            );

        // process rating comments data file

        $dataFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryNR.'/json/image-data/image-data-'.$pid.'.json';
        $fp = fopen($dataFile, 'r');
        $ratingCommentsData =json_decode(fread($fp,filesize($dataFile)),true);
        fclose($fp);

        $ratingCommentsData['CountC'] = $countCommentsSQL;

        $fp = fopen($dataFile, 'w');
        fwrite($fp,json_encode($ratingCommentsData));
        fclose($fp);

        $dataFile = $wp_upload_dir['basedir'] . '/contest-gallery/gallery-id-' . $galeryNR . '/json/' . $galeryNR . '-images-sort-values.json';
        $fp = fopen($dataFile, 'r');
        $ratingCommentsDataAllImages =json_decode(fread($fp,filesize($dataFile)),true);
        $ratingCommentsDataAllImages[$pid]['CountC'] = $countCommentsSQL;

        $dataFile = $wp_upload_dir['basedir'] . '/contest-gallery/gallery-id-' . $galeryNR . '/json/' . $galeryNR . '-images-sort-values.json';
        $fp = fopen($dataFile, 'w');
        fwrite($fp,json_encode($ratingCommentsDataAllImages));
        fclose($fp);

        $tstampFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryNR.'/json/'.$galeryNR.'-gallery-sort-values-tstamp.json';
        $fp = fopen($tstampFile, 'w');
        fwrite($fp, json_encode(time()));
        fclose($fp);

        // process rating comments data file --- ENDE

        echo "<p id='cg_changes_saved' style='font-size:18px;'><strong>Changes saved</strong></p>";

    }

// DATEN Löschen und exit ENDE	

        $proOptions = $wpdb->get_row("SELECT * FROM $tablename_pro_options WHERE GalleryID = '$GalleryID'");

        $imageData = $wpdb->get_row("SELECT * FROM $tablename WHERE id = '$pid'");
        $WpUserId = $imageData->WpUserId;
        $WpUpload = $imageData->WpUpload;

        $user_login = $wpdb->get_var("SELECT user_login  FROM $table_wp_users WHERE ID = $WpUserId ORDER BY ID ASC");

        if(!empty($imageData->IP)){
            $userIP = $imageData->IP;
        }else{
            $userIP = 'User IP when uploading will be tracked since plugin version 10.9.3.7';
        }

        if(!empty($imageData->CookieId)){
            $CookieId = $imageData->CookieId;
        }else{
            $CookieId = '';
        }


        $widthOriginalImg = $imageData->Width;
        $heightOriginalImg = $imageData->Height;
        $rThumb = $imageData->rThumb;

		$select_comments = $wpdb->get_results( "SELECT * FROM $tablename_comments WHERE pid='$pid' ORDER BY Timestamp DESC" );

        $wp_image_info = $wpdb->get_row("SELECT * FROM $table_posts WHERE ID = $WpUpload");
        $image_url = $wp_image_info->guid;
        $post_title = $wp_image_info->post_title;
        $post_description = $wp_image_info->post_content;
        $post_excerpt = $wp_image_info->post_excerpt;
        $post_type = $wp_image_info->post_mime_type;
        $wp_image_id = $wp_image_info->ID;

        $imageThumb = wp_get_attachment_image_src($WpUpload, 'large');
        $imageThumb = $imageThumb[0];

        $sourceOriginalImgShow = $image_url;

        $WidthThumb = 300;
        $HeightThumb = 200;

        // Ermittlung der Höhe nach Skalierung. Falls unter der eingestellten Höhe, dann nächstgrößeres Bild nehmen.
        $heightScaledThumb = $WidthThumb*$heightOriginalImg/$widthOriginalImg;


        // Falls unter der eingestellten Höhe, dann größeres Bild nehmen (normales Bild oder panorama Bild, kein Vertikalbild)
        if ($heightScaledThumb <= $HeightThumb) {

            $imageThumb = wp_get_attachment_image_src($WpUpload, 'large');
            $imageThumb = $imageThumb[0];

            // Bestimmung von Breite des Bildes
            $WidthThumbPic = $HeightThumb*$widthOriginalImg/$heightOriginalImg;

            // Bestimmung wie viel links und rechts abgeschnitten werden soll
            $paddingLeftRight = ($WidthThumbPic-$WidthThumb)/2;
            $paddingLeftRight = $paddingLeftRight.'px';

            $padding = "left: -$paddingLeftRight;right: -$paddingLeftRight";

            $WidthThumbPic = $WidthThumbPic.'px';


        }

        // Falls über der eingestellten Höhe, dann kleineres Bild nehmen (kein Vertikalbild)

        if ($heightScaledThumb > $HeightThumb) {

            $imageThumb = wp_get_attachment_image_src($WpUpload, 'large');
            $imageThumb = $imageThumb[0];

            // Bestimmung von Breite des Bildes
            $WidthThumbPic = $WidthThumb.'px';

            // Bestimmung wie viel oben und unten abgeschnitten werden soll
            $heightImageThumb = $WidthThumb*$heightOriginalImg/$widthOriginalImg;
            $paddingTopBottom = ($heightImageThumb-$HeightThumb)/2;
            $paddingTopBottom = $paddingTopBottom.'px';

            $padding = "top: -$paddingTopBottom;bottom: -$paddingTopBottom";

        }

        echo "<div id='cgShowCommentsPicture' >";
            echo "<div id='cgVotesImageVisual' >";
                echo '<div id="cgVotesImageVisualContent">';

                echo '<a href="'.$sourceOriginalImgShow.'" target="_blank" title="Show full size"><img class="cg'.$rThumb.'degree" src="'.$imageThumb.'" style="'.$padding.';position: absolute !important;max-width:none !important;" width="'.$WidthThumbPic.'"></a>';
                //echo '<a href="'.$sourceOriginalImgShow.'" target="_blank" title="Show full size" alt="Show full size"><img src="'.$WPdestination.$value->Timestamp.'_'.$value->NamePic.'-300width.'.$value->ImgType.'" style="'.$padding.';position: absolute !important;max-width:none !important;" width="'.$WidthThumbPic.'"></a>';
                echo "</div>";
                echo '<div id="cgVotesImageVisualId">';

                echo "<strong>picture id:</strong> $imageData->id";
                echo "<br>";
                echo "<strong>IP:</strong><span style='font-size:12px;'>$userIP</span>";
                if($proOptions->RegUserUploadOnly==2){
                    echo "<br>";
                    echo "<strong>Cookie ID:</strong><br><span style='font-size:12px;'>$CookieId</span>";
                }

                if($WpUserId>0){

                    echo "<br>";
                    echo "<div class='cg_backend_info_user_link_container'>";
                    echo "<span style='display:table;'><strong>Added by:</strong></span><a style=\"display:flex;margin-top:5px;\" class=\"cg_image_action_href cg_load_backend_link\" href='?page=".cg_get_version()."/index.php&users_management=true&option_id=$GalleryID&wp_user_id=".$WpUserId."'><span class=\"cg_image_action_span\" >".$user_login."</span></a>";
                    echo '</div>';

                }

                echo '</div>';
            echo "</div>";
        echo "</div>";


		if($select_comments){
            echo "<form action='?page=".cg_get_version()."/index.php&option_id=$galeryNR&show_comments=true&id=$pid' method='POST' class='cg_load_backend_submit'>";

        echo "<div id='cgShowComments' class='cg_border_top_none' >";
		
		foreach($select_comments as $value){
		
		$id = $value->id;
		$pid = $value->pid;
		//$name = htmlspecialchars($value->Name);
        $name = contest_gal1ery_convert_for_html_output_without_nl2br($value->Name);
        //$name = 'asdfas&#x1f525&#x2744 dfasdf&#x1f355&#x1f525&#x1f30d';
        //var_dump($name);
        //$name = str_ireplace("/&amp;amp;#x/g","&#x",$name);
     //       $result = preg_replace('/abc/', 'def', $string);   # Replace all 'abc' with 'def'
        $name = preg_replace("/&amp;amp;#x/","&#x",$name);// do both to go sure
        $name = preg_replace("/&amp;#x/","&#x",$name);// do both to go sure
        //$name = preg_replace("/amp;/","",$name);// do both to go sure

        foreach($emojis as $emoji){
            $name = preg_replace("/$emoji/i","$emoji ",$name);// do both to go sure
        }

		$date = htmlspecialchars($value->Date);
		$timestamp = $value->Timestamp;
            $comment1 = contest_gal1ery_convert_for_html_output($value->Comment);
        $comment1 = preg_replace("/&amp;amp;#x/","&#x",$comment1);// do both to go sure
        $comment1 = preg_replace("/&amp;#x/","&#x",$comment1);// do both to go sure

        foreach($emojis as $emoji){
            $comment1 = preg_replace("/$emoji/i","$emoji ",$comment1);// do both to go sure
        }

            echo "<div style='margin-bottom:20px;margin-top:20px;'>";
		echo "<hr style='margin-left:0;'>";
		echo "<div style='display:inline;'><b>".$name."</b> ";
		echo "(<div id='cg-comment-$id' style='display:inline;'></div>):</div><div style='display:inline;float:right;'>Delete: &nbsp;&nbsp;&nbsp;&nbsp;<input type='checkbox' name='delete-comment[]' value='$id'></div>";
		echo "<br/>";
		
		
?>
<script>



var getTimestamp = <?php echo json_encode($timestamp);?>;
var id = <?php echo json_encode($id);?>;

var commentDate = new Date(getTimestamp*1000);

var month = parseInt(commentDate.getMonth());
	month = month+1;

var monthUS = month;

//alert(commentDate.getMinutes());

	var hours = commentDate.getHours();
	var minutes = commentDate.getMinutes();

	if(commentDate.getMinutes()<10){
		
	var minutes = "0"+commentDate.getMinutes();
		
	}
	
	if(commentDate.getHours()<10){
		
	var hours = "0"+commentDate.getHours();
		
	}
	
	commentDate = commentDate.getFullYear()+"/"+monthUS+"/"+commentDate.getDate()+" "+hours+":"+minutes;
	
	
//$("#cg-comment-"+id ).append( commentDate );	

var tagID = 'cg-comment-'+id;
//alert(tagID);
var elem = document.getElementById(tagID);
elem.innerHTML  = commentDate;


//alert(id);
//alert(commentDate);

</script>



<?php



		echo "<p>".html_entity_decode(stripslashes($comment1))."</p>";
				echo "<br/>";

		echo "</div>";
		
			}





echo "</div>";

								echo "<div id='cgShowCommentsDeleteSubmit'>";
		echo '&nbsp;&nbsp; <input class="cg_backend_button_gallery_action" type="submit" value="Delete selected comments" id="submit" style="text-align:center;">';
		//echo '<input type="hidden" value="delete-comment" name="delete-comment">';

		echo "</div>";
            echo '</form>';

        }

		else{
		echo "<div style='width:895px;padding:20px;background-color:#fff;margin-bottom:0px !important;margin-bottom:0px;border: thin solid black;text-align:center;'>";
		echo "<p style=\"font-size: 16px;\"><b>All picture comments are deleted</b></p>";
		echo "</div>";
			
		}

?>