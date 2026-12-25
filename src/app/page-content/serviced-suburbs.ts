/** A Melbourne locality the suburb search can confirm. Any other name asks the visitor to call. */
export interface ServicedSuburb {
  name: string;
  /** Another name people use for it. */
  alias?: string;
  postcodes: string[];
  /** Place on the suburb map, a 620 x 562 grid. Two remote places lie outside it. */
  x?: number;
  y?: number;
}

// One suburb a line: name|other name, postcode/second postcode, across and down on the map.
// A new suburb can go in without its map position. The build draws the map from these positions (tools/suburb-map.mjs).
export const servicedSuburbs: ServicedSuburb[] = `
  Abbotsford 3067 239 201
  Aberfeldie 3040 196 176
  Aintree 3336 102 156
  Airport West 3042 190 158
  Albanvale 3021 143 169
  Albert Park 3206 219 221
  Albion 3020 164 188
  Alphington 3078 250 188
  Altona 3018 164 232
  Altona Meadows 3028 147 238
  Altona North 3025 177 216
  Ardeer 3022 157 186
  Armadale 3143 246 227
  Arthurs Creek 3099 323 78
  Arthurs Seat 3936 221 488
  Ascot Vale 3032 204 186
  Ashburton 3147 272 233
  Ashwood 3147 280 233
  Aspendale 3195 280 313
  Aspendale Gardens 3195 287 313
  Attwood 3049 193 131
  Avondale Heights 3034 182 178
  Avonsleigh 3782 434 259
  Badger Creek 3777 460 137
  Balaclava 3183 236 234
  Balnarring 3926 289 493
  Balnarring Beach 3926 287 506
  Balwyn 3103 272 203
  Balwyn North 3104 273 194
  Bangholme 3175 318 324
  Baxter 3911 303 404
  Bayles 3981 475 394
  Bayswater 3153 347 222
  Bayswater North 3153 354 212
  Beaconsfield 3807 393 328
  Beaconsfield Upper 3808 409 301
  Beaumaris 3193 255 293
  Beenak 3139 497 248
  Belgrave 3160 383 256
  Belgrave Heights 3160 381 263
  Belgrave South 3160 384 269
  Bellfield 3081 254 173
  Bend of Islands 3097 355 147
  Bentleigh 3204 254 261
  Bentleigh East 3165 265 261
  Berwick 3806 379 325
  Beveridge 3753 223 31
  Big Pats Creek 3799 546 179
  Bittern 3918 309 479
  Black Rock 3193 246 287
  Blackburn 3130 300 208
  Blackburn North 3130 302 201
  Blackburn South 3130 298 218
  Blairgowrie 3942 145 493
  Blind Bight 3980 377 413
  Bonbeach 3196 289 334
  Boneo 3939 196 513
  Bonnie Brook 3335 108 150
  Boronia 3155 354 228
  Botanic Ridge 3977 349 377
  Box Hill 3128 288 208
  Box Hill North 3129 291 201
  Box Hill South 3128 288 217
  Braeside 3195 284 303
  Braybrook 3019 178 191
  Briar Hill 3088 288 149
  Brighton 3186 237 254
  Brighton East 3187 245 258
  Broadmeadows 3047 208 137
  Brookfield 3338 54 145
  Brooklyn 3012 174 208
  Bruces Creek 3757 319 37
  Brunswick 3056 222 181
  Brunswick East 3057 228 183
  Brunswick West 3055 215 178
  Bulla 3428 153 106
  Bulleen 3105 276 182
  Bundoora 3083 263 144
  Bunyip 3815 534 351
  Bunyip North 3815 535 336
  Burnley 3121 243 213
  Burnside 3023 136 171
  Burnside Heights 3023 138 162
  Burwood 3125 285 224
  Burwood East 3151 298 225
  Cairnlea 3023 150 176
  Calder Park 3037 138 130
  Caldermeade 3984 465 427
  Cambarville 3779 604 72
  Camberwell 3124 268 218
  Campbellfield 3061 222 128
  Cannons Creek 3977 367 412
  Canterbury 3126 270 210
  Cape Schanck 3939 196 542
  Capel Sound 3940 187 494
  Cardinia 3978 411 378
  Carlton 3053 224 198
  Carlton North 3054 227 190
  Carnegie 3163 261 245
  Caroline Springs 3023 131 163
  Carrum 3197 291 342
  Carrum Downs 3201 312 354
  Catani 3981 504 401
  Caulfield 3162 249 242
  Caulfield East 3145 257 240
  Caulfield North 3161 248 235
  Caulfield South 3162 248 246
  Chadstone 3148 279 240
  Chelsea 3196 287 328
  Chelsea Heights 3196 294 324
  Cheltenham 3192 263 283
  Chirnside Park 3116 368 173
  Christmas Hills 3775 366 124
  Chum Creek 3777 442 104
  Clarinda 3169 281 270
  Clarkefield 3430 150 34
  Clayton 3168 290 260
  Clayton South 3169 290 269
  Clematis 3782 411 267
  Clifton Hill 3068 237 193
  Clyde 3978 381 369
  Clyde North 3978 384 354
  Cobblebank 3338 73 153
  Coburg 3058 223 169
  Coburg North 3058 225 160
  Cockatoo 3781 442 268
  Cocoroc 3030 87 267
  Coldstream 3770 398 158
  Collingwood 3066 233 199
  Coolaroo 3048 211 124
  Cora Lynn 3814 491 378
  Cottles Bridge 3099 330 98
  Craigieburn 3064 204 88
  Cranbourne 3977 352 356
  Cranbourne East 3977 363 361
  Cranbourne North 3977 361 342
  Cranbourne South 3977 337 372
  Cranbourne West 3977 341 355
  Cremorne 3121 235 212
  Crib Point 3919 320 487
  Croydon 3136 355 195
  Croydon Hills 3136 348 185
  Croydon North 3136 355 183
  Croydon South 3136 352 206
  Dallas 3047 212 131
  Dalmore 3981 413 397
  Dandenong 3175 325 294
  Dandenong North 3175 325 279
  Dandenong South 3175 327 314
  Deanside 3336 117 160
  Deepdene 3103 265 204
  Deer Park 3023 142 181
  Delahey 3037 145 155
  Derrimut 3026 141 194
  Devon Meadows 3977 363 387
  Dewhurst 3808 429 291
  Diamond Creek 3089 302 131
  Diggers Rest 3427 117 105
  Dingley Village 3172 290 292
  Dixons Creek 3775 411 93
  Docklands 3008 216 207
  Don Valley 3139 482 167
  Doncaster 3108 289 190
  Doncaster East 3109 305 188
  Donnybrook 3064 234 64
  Donvale 3111 314 193
  Doreen 3754 290 93
  Doveton 3177 336 297
  Dromana 3936 226 477
  Eaglemont 3084 263 179
  East Melbourne 3002 231 205
  East Warburton|Warburton East 3799 545 164
  Eden Park 3757 266 40
  Edithvale 3196 285 322
  Elsternwick 3185 241 242
  Eltham 3095 302 153
  Eltham North 3095 296 144
  Elwood 3184 233 240
  Emerald 3782 422 264
  Endeavour Hills 3802 345 290
  Epping 3076 249 115
  Essendon 3040 202 172
  Essendon Fields 3041 197 160
  Essendon North 3041 198 166
  Essendon West 3040 192 173
  Eumemmerring 3177 340 301
  Exford 3338 50 159
  Eynesbury 3338 52 192
  Fairfield 3078 246 185
  Fawkner 3060 225 149
  Fernshaw 3778 498 94
  Ferntree Gully 3156 353 241
  Ferny Creek 3786 376 239
  Fieldstone 3024 94 171
  Fingal 3939 178 515
  Fitzroy 3065 230 198
  Fitzroy North 3068 231 189
  Five Ways 3977 368 389
  Flemington 3031 209 190
  Flinders 3929 242 545
  Footscray 3011 196 197
  Forest Hill 3131 308 218
  Frankston 3199 296 379
  Frankston North 3200 302 365
  Frankston South 3199 291 391
  Fraser Rise 3336 121 149
  Gardenvale 3185 242 249
  Garfield 3814 516 350
  Garfield North 3814 518 328
  Gembrook 3783 466 276
  Gilderoy 3797 533 227
  Gladstone Park 3043 194 140
  Gladysdale 3797 504 214
  Glen Huntly 3163 255 245
  Glen Iris 3146 263 227
  Glen Waverley 3150 306 240
  Glenroy 3046 207 147
  Gowanbrae 3043 196 148
  Grangefields 3335 90 147
  Greensborough 3088 282 146
  Greenvale 3059 193 112
  Gruyere 3770 428 167
  Guys Hill 3807 399 310
  Hadfield 3046 216 150
  Hallam 3803 349 305
  Hampton 3188 242 269
  Hampton East 3188 251 269
  Hampton Park 3976 347 321
  Harkaway 3806 382 301
  Harkness 3337 56 127
  Hastings 3915 313 460
  Hawthorn 3122 252 210
  Hawthorn East 3123 259 213
  Healesville 3777 452 123
  Heath Hill 3981 529 428
  Heatherton 3202 273 278
  Heathmont 3135 338 213
  Heidelberg 3084 266 173
  Heidelberg Heights 3081 260 168
  Heidelberg West 3081 256 167
  Highett 3190 255 276
  Hillside 3037 133 141
  HMAS Cerberus 3920 323 494
  Hoddles Creek 3139 480 219
  Hoppers Crossing 3029 112 233
  Hughesdale 3166 272 249
  Humevale 3757 312 40
  Huntingdale 3166 283 254
  Hurstbridge 3099 318 113
  Iona 3815 522 377
  Ivanhoe 3079 256 179
  Ivanhoe East 3079 262 184
  Jacana 3047 202 139
  Junction Village 3977 357 372
  Kalkallo 3064 222 55
  Kallista 3791 397 245
  Kalorama 3766 391 208
  Kangaroo Ground 3097 332 140
  Kealba 3021 166 163
  Keilor 3036 166 153
  Keilor Downs 3038 157 156
  Keilor East|East Keilor 3033 183 167
  Keilor Lodge 3038 156 145
  Keilor North 3036 154 139
  Keilor Park 3042 178 157
  Kensington 3031 208 195
  Kew 3101 253 200
  Kew East 3102 260 195
  Keysborough 3173 307 300
  Kilsyth 3137 368 201
  Kilsyth South 3137 365 213
  Kinglake 3763 383 55
  Kinglake Central 3757 370 44
  Kinglake West 3757 343 32
  Kings Park 3021 144 163
  Kingsbury 3083 253 154
  Kingsville 3012 189 202
  Knoxfield 3180 341 244
  Koo Wee Rup 3981 440 404
  Koo Wee Rup North 3981 461 383
  Kunyung 3930 272 397
  Kurunjang 3337 69 127
  Lalor 3075 244 129
  Lang Lang 3984 472 442
  Lang Lang East 3984 506 442
  Langwarrin 3910 318 381
  Langwarrin South 3911 316 400
  Launching Place 3139 473 187
  Laverton 3028 144 228
  Laverton North 3026 155 212
  Lilydale 3140 383 176
  Little River 3211 31 281
  Longwarry 3816 554 360
  Lower Plenty 3093 287 161
  Lynbrook 3975 343 330
  Lyndhurst 3975 340 337
  Lysterfield 3156 353 259
  Lysterfield South 3156 352 280
  Macclesfield 3782 436 241
  Macleod 3085 268 157
  Maidstone 3012 187 189
  Main Ridge 3928 225 509
  Malvern 3144 252 228
  Malvern East|East Malvern 3145 264 238
  Mambourin 3024 71 245
  Manor Lakes 3024 71 234
  Maribyrnong 3032 193 185
  Maryknoll 3812 485 320
  Matlock 3723
  McCrae 3938 209 487
  McKinnon 3204 254 255
  McMahons Creek 3799 583 145
  Meadow Heights 3048 205 120
  Melbourne|Melbourne CBD 3000/3004 222 205
  Melbourne Airport 3045 176 135
  Melton 3337 68 137
  Melton South 3338 62 149
  Melton West 3337 53 135
  Mentone 3194 266 292
  Menzies Creek 3159 403 260
  Mernda 3754 273 93
  Merricks 3916 272 504
  Merricks Beach 3926 281 509
  Merricks North 3926 269 483
  Mickleham 3064 196 66
  Middle Park 3206 223 224
  Mill Park 3082 264 127
  Millgrove 3799 508 172
  Mitcham 3132 319 207
  Modella 3816 534 395
  Monbulk 3793 408 236
  Monomeith 3984 458 413
  Mont Albert 3127 282 207
  Mont Albert North 3129 283 200
  Montmorency 3094 289 155
  Montrose 3765 380 204
  Moonee Ponds 3039 206 180
  Moorabbin 3189 260 271
  Moorabbin Airport 3194 276 288
  Moorooduc 3933 287 431
  Mooroolbark 3138 370 188
  Morang South 3752 279 120
  Mordialloc 3195 276 302
  Mornington 3931 258 421
  Mount Burnett 3781 448 288
  Mount Cottrell 3024 91 200
  Mount Dandenong 3767 385 217
  Mount Eliza 3930 276 401
  Mount Evelyn 3796 395 190
  Mount Martha 3934 249 441
  Mount Toolebewong 3777 470 156
  Mount Waverley 3149 291 238
  Mulgrave 3170 311 264
  Murrumbeena 3163 267 247
  Nangana 3781 457 240
  Nar Nar Goon 3812 461 343
  Nar Nar Goon North 3812 461 329
  Narre Warren 3805 364 311
  Narre Warren East 3804 386 283
  Narre Warren North 3804 364 295
  Narre Warren South 3805 362 332
  Newport 3015 188 220
  Niddrie 3042 191 166
  Noble Park 3174 311 285
  Noble Park North 3174 317 276
  North Melbourne 3051 217 197
  North Warrandyte|Warrandyte North 3113 328 160
  Northcote 3070 238 184
  Notting Hill 3168 297 252
  Nunawading 3131 310 207
  Nutfield 3099 315 96
  Nyora 3987 515 471
  Oak Park 3046 205 155
  Oaklands Junction 3063 172 76
  Oakleigh 3166 277 250
  Oakleigh East 3166 286 252
  Oakleigh South 3167 277 262
  Officer 3809 407 335
  Officer South 3809 414 348
  Olinda 3788 391 229
  Ormond 3204 256 252
  Pakenham 3810 434 339
  Pakenham South 3810 445 374
  Pakenham Upper 3810 447 306
  Panton Hill 3759 338 115
  Park Orchards 3114 327 188
  Parkdale 3195 271 298
  Parkville 3052 218 190
  Parwan 3340 18 160
  Pascoe Vale 3044 212 158
  Pascoe Vale South 3044 213 168
  Patterson Lakes 3197 297 338
  Pearcedale 3912 336 405
  Plenty 3090 287 129
  Plumpton 3335 110 130
  Point Cook 3030 133 248
  Point Leo 3916 268 519
  Port Melbourne 3207 211 217
  Portsea 3944 122 471
  Powelltown 3797 546 231
  Prahran 3181 237 224
  Preston 3072 240 167
  Princes Hill 3054 224 188
  Quandong 3030 38 220
  Ravenhall 3023 134 181
  Red Hill 3937 243 494
  Red Hill South 3937 252 502
  Reefton 3799 589 129
  Research 3095 313 148
  Reservoir 3073 242 153
  Richmond 3121 239 208
  Ringwood 3134 333 204
  Ringwood East 3135 342 204
  Ringwood North 3134 333 195
  Ripponlea 3185 236 238
  Rockbank 3335 96 164
  Rosanna 3084 267 167
  Rosebud 3939 200 493
  Rosebud West 3940 187 495
  Rowville 3178 340 261
  Roxburgh Park 3064 208 107
  Rye 3941 160 499
  Rythdale 3810 429 374
  Safety Beach 3936 237 466
  Sandhurst 3977 323 345
  Sandringham 3191 245 277
  Sassafras 3787 383 232
  Scoresby 3179 332 247
  Seabrook 3028 139 240
  Seaford 3198 294 359
  Seaholme 3018 174 231
  Seddon 3011 194 201
  Selby 3159 392 258
  Seville 3139 428 187
  Seville East 3139 442 185
  Sherbrooke 3789 387 239
  Shoreham 3916 257 522
  Silvan 3795 416 213
  Skye 3977 320 359
  Smiths Gully 3760 355 106
  Somers 3927 307 505
  Somerton 3062 220 114
  Somerville 3912 311 421
  Sorrento 3943 133 481
  South Kingsville 3015 185 214
  South Melbourne 3205 222 215
  South Morang 3752 273 113
  South Wharf 3006 217 211
  South Yarra 3141 235 218
  Southbank 3006 223 211
  Spotswood 3015 189 213
  Springvale 3171 301 274
  Springvale South 3172 300 287
  St Albans 3021 158 168
  St Andrews 3761 354 91
  St Andrews Beach 3941 170 520
  St Helena 3088 291 141
  St Kilda 3182 231 231
  St Kilda East 3183 239 232
  St Kilda West 3182 226 228
  Steels Creek 3775 394 87
  Strathewen 3099 349 62
  Strathmore 3041 204 163
  Strathmore Heights 3041 195 152
  Strathtulloh 3338 73 159
  Sunbury 3429 125 83
  Sunshine 3020 170 191
  Sunshine North 3020 171 180
  Sunshine West 3020 160 195
  Surrey Hills 3127 278 212
  Sydenham 3037 142 146
  Tarneit 3029 101 218
  Tarrawarra 3775 419 119
  Taylors Hill 3037 137 154
  Taylors Lakes 3038 151 145
  Tecoma 3160 380 252
  Templestowe 3106 298 177
  Templestowe Lower 3107 284 179
  Tenby Point 3984 434 517
  The Basin 3154 366 228
  The Patch 3792 401 244
  Thomastown 3074 243 136
  Thornbury 3071 240 176
  Thornhill Park 3335 85 155
  Three Bridges 3797 523 221
  Tonimbuk 3815 534 311
  Toolangi 3777 433 63
  Toolern Vale 3337 68 96
  Tooradin 3980 394 409
  Toorak 3142 244 220
  Toorongo 3833
  Tootgarook 3941 177 498
  Tottenham 3012 177 199
  Travancore 3032 212 189
  Tremont 3785 372 242
  Truganina 3029 121 206
  Tuerong 3915 282 458
  Tullamarine 3043 186 147
  Tyabb 3913 313 438
  Tynong 3813 495 347
  Tynong North 3813 494 324
  Upper Ferntree Gully 3156 366 248
  Upwey 3158 374 253
  Vermont 3133 320 217
  Vermont South 3133 314 226
  Vervale 3814 510 372
  Viewbank 3084 275 165
  Wandin East 3139 425 204
  Wandin North 3139 413 187
  Wantirna 3152 332 225
  Wantirna South 3152 334 236
  Warburton 3799 523 173
  Warneet 3980 366 418
  Warrandyte 3113 323 170
  Warrandyte South 3134 337 179
  Warranwood 3134 340 184
  Watsonia 3087 272 151
  Watsonia North 3087 273 144
  Watsons Creek 3097 345 128
  Wattle Glen 3096 314 129
  Wattle Park 3128 289 211
  Weir Views 3338 61 159
  Werribee 3030 93 250
  Werribee South 3030 116 279
  Wesburn 3799 503 184
  West Footscray 3012 185 197
  West Melbourne 3003 217 202
  Westmeadows 3049 193 134
  Wheelers Hill 3150 313 255
  Whittlesea 3757 287 45
  Wildwood 3429 154 76
  Williams Landing 3027 133 229
  Williamstown 3016 194 229
  Williamstown North 3016 185 226
  Windsor 3181 235 226
  Wollert 3750 243 97
  Wonga Park 3115 351 170
  Woodstock 3751 249 64
  Woori Yallock 3139 459 188
  Wyndham Vale 3024 80 237
  Yallambie 3085 278 159
  Yan Yean 3755 286 71
  Yannathan 3981 500 417
  Yarra Glen 3775 392 121
  Yarra Junction 3797 492 190
  Yarrambat 3091 293 114
  Yarraville 3013 190 207
  Yellingbo 3139 453 216
  Yering 3770 389 143
  Yuroke 3063 187 89
`.trim().split('\n').map(line => {
  const [, names, postcodes, x, y] = line.trim().match(/^(.+?) ([\d/]+)(?: (\d+) (\d+))?$/)!;
  const [name, alias] = names.split('|');
  return { name, alias, postcodes: postcodes.split('/'), x: x ? +x : undefined, y: y ? +y : undefined };
});
