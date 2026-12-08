( function ( $ ) {
	'use strict';

	$( document ).ready( function () {
		$( '.ns_featured_posts_icon' ).on( 'click', function () {
			var $this = $( this );
			var $table = $( '#posts-filter' );

			var $postId = $this.data( 'post_id' );
			var $postType = $this.data( 'post_type' );

			var $targetStatus = $this.hasClass( 'selected' ) ? 'no' : 'yes';

			$.post(
				NSFP_OBJ.ajaxurl,
				{
					action: 'nsfeatured_posts',
					post_id: $postId,
					post_type: $postType,
					ns_featured: $targetStatus,
					nonce: NSFP_OBJ.nonce,
				},
				function ( data, status ) {
					if ( 'success' === status ) {
						if ( true === data.status ) {
							$this.toggleClass( 'selected' );

							if ( true === data.uno ) {
								$table
									.find( '.ns_featured_posts_icon.selected' )
									.not( '[data-post_id="' + $postId + '"]' )
									.each( function ( i, el ) {
										$( el ).removeClass( 'selected' );
									} );
							}
						} else {
							alert( data.message );
						}
					}
				}
			);
		} );
	} );
} )( jQuery );
