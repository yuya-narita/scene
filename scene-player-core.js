/*
 * Scene Player Core v1.13.0
 * Runtime for Scene Format v1.0
 * No splitter / studio authoring logic lives here.
 */
const AHAKO_COMMON_AVATARS={"m01":"data:image/webp;base64,UklGRjYDAABXRUJQVlA4ICoDAADQDwCdASpAAEAAPpE6mUilo6KhNfXeYLASCWcAykL1vkuSxwH7xDdLYW6bmZz5MPqn2BjBU+dHiRymGt+qxEsYGNUpPtw8J0tNaQZcEwXFe+yC5V/GeRsQZDfWtW7RY00p7qZopym5Do67/bXBEcgObucxV6Bk6H+PH0m3PGnF/d/MYQkNLEgA/v28yvSRQ9Ho7yrp5O2F7xDGBQCSJm46379/MItb52fmHmfoVj17ZrAxGsbWdxJCG6PjP0PHod4VZUDay6yOdsW2lRa46v+mPM4BHWouPQHoY/3eCbwJ9OZtdeKu2S92Nft0gM7wgyT5sgNXNqc5+TBNuQf0xOqcxssmy5GKU8J95r3u31IurfWIq84dDsqeX4mkoZoQDpYAa7PRuXvk5hBdXCGPaw1NDNjhV3rD7o9Pb7P9bX/SucSSrhlJaWftsQNNmbL3VpZkNA1OZEAniQMXfnZXkc1ZCtek6+gZ/Nkr2vipw1p/0Ghw1Gm80QEYiHSPs/95O9ztHHGBWRN5iEPPIpFpaLI5b01IvIUH9prq4ocsg2a645Q+JF2GVHMRV1x18G/Arfz8ZkyWcC73bgggEnjD6+jMnVpxwFceejxTpHi+Hq+L2T98GMkMLZ3ImXtfA4yIHMR7Uj3TWhyYsIzQ1KBDz+a99X3qzS9gTe/UqZbn+WHtoG+/Za5FhPN/mVjzt17yRr5s0jslgyPoamM1lPuM2cWH3fBl/Q/SKbOSqiGdjmuFasKY1SXQPG8ISTUmOO9Gfln8DaadeMqieCE+JrJHdOOsBnY44bIdsLXgfFTsRbq7eU9ptyIyiXjYMQXSXJDZ5SzTninEFSmm3C0m7miOv6/xSToTI28T+N0j4p8qq/YUSCWKuWv1kWfyDzJ66Mr35XuAJcyLUJT9eaLE+Vd6r368qh3yJ+iW348zHUd4VbQrlkRAEKiMr6mSMT1BaKnpQGJVZMipiaUpICoVtbL7XipJiM9RO9hWnkeisKyTWlPyyJd0J9B3Vdln2yjHfSmEcx5k7q+vm0wgEq//v4RnR/mGHQgljMrfMh/xc1d3JQi29KfVQVGSmgJTAAA=","m02":"data:image/webp;base64,UklGRpoDAABXRUJQVlA4II4DAADwEACdASpAAEAAPpU6lkiloyIhNfdOYLASiWMAwFwgibq7/KWGeOju5l6aXqal5EtQRVNCeW+Eiu0c8XcL9dlQkvVn+wJ8tBfpu3uNCvucALl7zvx7WCxM/K0EtPgSVOR2VKDHE/KHwNDY1tV5Gn+Yjg/OiZXc+hgWa8h60HYNvn7EROzOtMqyS9a6XdXjicAA/v6Ts/grQm1CxVgb3wTp3+wdWYrVsnMxEdKiSq1Neej2bMyXlruVdCD1lZ8ppefm3SWjYIUj5j9YqbBCAvfBqOXCCnMCdtbKDPqbqZyYtih/TmCVap3kgn0ppA4TSsMXoQ8o2vfc46ttU5ajXHZJBhD13X4zxzYTiQmkT4VSWO+TqIqb8sL5moOhTIhTvN+WBRhZPjQJK7bOFtPVvVMA5q6l0NhqtwHNsy0I2dDtIsLiTcQHoSBwuYAAD+RzIbGAQ0/MHLiORQorkHLR2FT0oztQ0GiZCmuQ3eUaz1AZrsrjrIqjEKeGkRUKccqCNNj8qlDNmHiFAFZXapB3VtluG/BONBlk74/PK1EbREecsCJQsbszQcpzelm4JLw6ISnl6a5qMf6MNCbU3kxSjyzVLOZkFW0y9+CenbP4O+h7LRYLGc8nKUZtWC4yV6haCjGBnMLxPsUBpxVjNVnqKH7DBcSKgFa3JinflR0syG7z56BaZyIh+RHhe6jhj2nD6Nj75Y6pqv1laGUQBfbf5L5YF732o+AYlN7zwq8wqhaHmbTedxLHUxae0pzV+L9iJazEiqY3v7js6+z8ALbRJ3HBweD2BXaU6kutbh/hbC43TebakD6r8R46P1Zqzz56k9IQBVBq8MbQy2GrXaXVQizyDFUM4NMyjNh1vnp2m2KI/fKyJVD9sKiXlazbZL1rULa5T0tsrGmUrOlxFuOZKRSg0ZYjvY5/w0rHLM6kXZklw0FtmCfxFpaNEKAJa6AiSSR9UmP4qS052nhBtOvaVwygQk3Bmseo1+CKbzs6AyooTjxpTMigq73FtI0NgVqHO4GSYTz+nOLpegnKVv30ya0RlOrxQjYA6zU9Y5fIk+fKUnE4ynGHjQHds4eg83ttO4pucFVimK6l7RChHwg3dTC8an9VequoykfT4aOF3z6p0N79bPXTcVigsY/lK5tXCoyuw7ARImnONge6WhxwmmhZ/CYUR/+7HA6JJzqjipu3zLtQ441FWXGsNc1w9MAA","m03":"data:image/webp;base64,UklGRmIDAABXRUJQVlA4IFYDAADQEACdASpAAEAAPqFEnEumIyKhqBgLUMAUCWUAxnP4CgDaj8nod8/wOUu0cKRm/RVaSE8t8JpHlM12arb6EIVdsXk4CD0DCZfPI7R808EC5AdzGEqi8jjuJrhAdYc0saiuZVnOP9RS4JdkHAC6NNrjWQyj4TUPkmSfExQf9d3EmbyM8+ZT7PkmKV8vSYGwAAD++Bzp4oTo60IUaSzZ5Ph5+3GQbXbb3GeNvgDbMdpvSER4b/vLdDsi+gjtokCOYOPwGhq0GREbS3FTLGcSrILxtw2P4OM8nIea8l10PxqvjFVtXOBchsKqRRd/OVFX/EEDbxe8xC4lpDGDwSGtwSmWOhtihpMtiW+Wve6qLdQxMwD7qGlm88vbPWTX3swC91CVj96DXfVnGZFkTMKETwHNCLYP+/zcSvre79HL5I0khGGoJr1ASQ1Vye/6UTO7Sm0KVxbHQzegpDXzS7fAMzX29JWoDx3Stf6sUf5yFkwJTa3d+K1M8R7BF/PE58dRGj3mri+o9FG70VbypmUQZgIfJ0bhprdkZ31lOE9eoXQt9N/oyIgtksxocqiZHUqRXNWVg58u0dOpfVee70bx36t6iSDPxAoJq3fCCFZgiBat4ywBnLOlKeHCQwU5Tp9Pw3LcVYaosFeOR9Fu4gVikMfVtAtStgY3pwsLcP6RLd89u2VlSAEK9MZ5Z4hr5pzB1izLRidoVnlQntntHMgJc/ZiDFhxsd9cVDJNfIFya6Kyxx+ePJWouR3nOt0itoSWjcfDckhbVXBI5r1/oL0Cvd0KkmULjU9SKGG6zTZKnYfNhuDV0yyds/Dj9pztIDX1XxHA5759mtTsVP35R8TCnbzbr3ygt81gU6LP2YoCiV/65TRcLo6XD+2ni3GHb6GLBIdptDuz4O6G/PGf/s5OAZR2+q1LMm/+3hsqdpk8wEjzHBZ/qULXpXB0LGgg1RAXOREbC1l+JBeG+JfuEFkdPC6l7H8b1bBovgmVWeVIDOBjTfktiXzK0Bb5SZPtxdFMz3A0obncEbukRL5JOvjhQot4t7dWkTNjf0RJ143UU40YqbngQbWUdvoPeY+e4K26ll6dv1k6+Kt1fHOvtR0fuNhrcFN7cV/z4hdlhXbhbb9UUKFbygAAAA==","m04":"data:image/webp;base64,UklGRuoCAABXRUJQVlA4IN4CAADwDgCdASpAAEAAPp0+mEiloyIhM/mZWLATiWcAz+ANF06Kwu636p1Ctm6KWRpCneYydi9u9gsNLMKGJhXAuP7pxYgEgJL8ag8F7VTAr/KGOWOyQAkZW0y5edMBVj57dqCwfdGCalXjPcdTQniCr+DtKdonVe124HfpZVW0uK9+AAD+/xIdGqukPf+bYvET9XWxrPbZXDvw7n6N4Un/oPwF7fyz+rStixtwu2dU6CU7J/M8a59udzHo+Ro5gOB/P85rD7Qh94PRNj/r33OX1fG6krKlGvBbveXTtAFb/azKYzeBA8zTjEBf8NZazL2bn9UphF+rM+bI9vmOOlKRzhm4LFtZ2f9AkGxedNkCl0EzF0tk0aXpa7oM0up8dA9C3QFYdWycDj8cvjODVctdPUtAf6kbKQkBtkTo+q18WBMJ3Gsgf2+F/SSh44GPqQF0oipOu4Dy63MpoWkYFLI+5IlmlW6sWcNM8u8T8ooYLtl1G3qALG5ianKZYMOIKZdooV8qTD0eOeH4gKquRvUYmjRys8ZIsnWd7mqPsxJAkC3HrlYmph6+kbV8xnEOxiOqCqGd+t4rUMF1paaH5XXJNzj2elpinOA+H/3sri/M05zj90nIde9fmoF0Uc1EmJJYrq/gT/Or7MrVHoAqHGwfDRXnx6/jPrqEOqLc4oOepkbOEz7/CMWdN0n6B1pXTUsG3EQoqoCRqzJAifTkbOkuIxy1JciPtrgQbS0xrIqIOqJrZQd56EDXfwJCFaH2kM4WdPOKEpy6vCtKUQn1ba1bnCnOhbGrD8x0gEbmj2pgsLBirI7g240dwXDgUpJmId5oqgwUcqBy7mOF7swm9WhJBgyomqz/Q17vdibEY9ei75sKz/2WlMu5/5DNQI5DfaDWiu5P7u2aA6WTdDRc+L2hP7MibcGOF0L+fb5UGcHpDreK7tdFT2rttfvOnoCu7re1ZWHAg7fju5OL/+D2vdAAAA==","m05":"data:image/webp;base64,UklGRhoEAABXRUJQVlA4IA4EAACwEQCdASpAAEAAPqFEmUimJCIhMBQM+MAUCWcAw3a/uI9Yc/CcWK1XvI8EtNPj99DnO99NewT+uTA9jFIbICOEf1kZtrSkICZx/q3sodOdSCORIuMrkoOMEUXSl84d1LaHMAisqZTjI+Z+mirep+1oVJS6sg9kQ7JHm8YD/Fc/PQEpB6j/ArcbQ+pXHf76NhkxBEHVkJAA/v8SHaK65t1hn1q13SCM1GCG+goYvmC/vyG5BYNRIgOwRd1wrlSVQuLoQ6Ou/JsaUAL4hWw3IF4XPKOqqKUOogq3Kzuy/u/Nl6lQCppnE9Fww6p4yFEf3fNg4idGjMSmfKSvBcwQfNlXQg2/Ya+kIj3yoYO4gCYaPc0lVEvXblwyAmCzZ1J0YpLdyX0LgBO+ARq0tKMdQun2ncknl4+ZahTnl2DAgDaaKBFl8wCSujxIz+XpASPhl9t5OEelz/c8nLtkI2emz6nfDaxsyGF7T+6wxGi3j+f+SyrIvtMjiKIyVvahxY1RHtYIrM3swPnAUTr7Tzf3b4VpP7Q1BYLHT93yEUCzrQ7inKUhvSl/e1XyMX2U/zpNyV0I3pYJOv97OqELT1RuQLX+vb9/S+9bRfb+ojUaa5jfP8r2ZK59Tbs2/AvxHofyDT37HmLOEdyxGa6N0xToFqnahyaMr40JyjHa42pOVoq+vXRea5SI5InPS4TV/Kf/LEcdAOSESS0FnsLkqbPMQBgBFgU2TG7hqwuA26TTSg/SVe8glWkP+kBafCT3N3QndDsulLmAETXIhzx2EFwUH78OV0MdElchNJtJuWDN/Lt4TK3qsaPEdiizlxLJv01jFXFKO7kzs/lpX912jhMB0wKmHgk1WGKhgJsJ4s0ei//qLs0iush9S80RXkBOvI7nnl78ON5N9C5GRd4+jxIFMB890Sn5GUYXUbA/reblv1+h6X+4i2iVSs7KyyxyIEUVoq5fDNxdqITlBgYzPhrUCbEHlIblWlxI6H0fFUp9FxJcPK6RAJARSRMgu4pzF0rblGXULBI1N0lTsUF7IQ8GKUXYInMwX//a5cij+dH6fqtCOPblOgX4QgGysI18cunBMKP/oGNCOrRnmbNdOHV7Tw/F1DA6aL1zLZyLzFZxF73J97w0xTrCme0NSaEm0rX8+O6SOeaX+E6sd3Z3QCYZZqz0laxTB46RTXft+HySM+UsPfKyBEuMldXPw7YhaR5QRNb7ofB+8CYh3agVsDFTcQ2pzlw/fi+TE29Twn5KmxFx8ETDq9r0+nyHlXl8t8eRDT0YwqZ+WLyIDmyS5261biTlWf0D8fCv5UEfknmqOc8bLiVAa/jT191LatbuWtqf+m/dRYeelvAU9idH+RUi9tc8SnPJFwHz0UDXIOcAAAA=","m06":"data:image/webp;base64,UklGRg4EAABXRUJQVlA4IAIEAAAwEgCdASpAAEAAPpU+mEilo6KhM/zKqLASiWMAvJvGQTvO+83yiAJjTDgZeOngmk+R/v39drmnH8P9xvatqIxx7cTyBBatpcPfj+uGLKfcJ2H4JYMSXrm5mKQ7q3fNY1pwDnK21liRNw6Y6UP285P57aodwcaRfkzQXHHjHmUdRXRv3YvKaJ1lEBayVIoBzotFZlVomqR9OMygAP7/Eh2ZzjE/OgipXD54FkVgwE0aat9v/pTJH3+e/O4Qe9sGdfo4iab+GW+ItzcuvCaPF46j0vhzISaSmbRUmEzMWhf9sQzMkc55NoiCKEGqciOr2fIY9r4Gg346MM5rxOvr7xqOzLfFJ+TRdGj05RnWj5MZi/rFxZdoYhBLgk7Xsa2dh+nsoZhKreUIAb7cVhxyzBiH0XOzN4Zr5PzLV/l1fXXU0LoVEx5xBzayTntuz26oe64IGojtXioLyLFtGic8mtAHcAV456gHRpe9C4wErDI0UToHFbg7Q5uchAUdwjJ0pDWnTwWqf73/Dfs8vgq33Xa69t+0YLiFef6QDPMZOaUEJhSzGBMWjViuDwoBCNx6cxNAGv6i1hqRV19dqQZ6/at1MD9USC8+iMfRUU2isn+jForDU7t/sVm6A1U35LxTVgoNJ2w8VMgFiDB6x5P/yF1Oq74OpqAVNR+Cf9IhaUIvimmFj9Z+BKQI9HnVjiStIKtLmXj31FFykCORNagTKfhiutvTLKVWjGtEF9df6sjmnks2/Wa7vv1O3vyuCXq/a1gzA4/dbXiva1vdEqHMf+ghxaEpxiUQPTUYUBa6bUQ399HVfJXFqXhBjT8D/+NnE5XLnikJs7V8KLEXi8q/NPHpEA0NzhBoAiCeVa1eQuIXpb98qFERj6OMdtVFMKfQWn1Zw5zeVxyVScU/i+cKSg72WYHZaaQSmdcZ/dxJ5RwkVGjss9l79/c7VMHP419XE88QETJKHNL6BGEnxuaZA/Zs76MsQ+RlOigUwThFxrHDx7jsxWGrRUVN5Aac4f3XFPujBKV/ul0snXn1MRYNE7NTMQfbnnP0rIgoG0MnHzurnsUPGOMhqlSYdUVCL+wGgTIeiwpTM8FU9FK+/CFos417FkhH6S3mFo2FBT6bfo2L74PN8Z7hGfnBDyhGID+JolrKq0tH45IDnbL4TOpUs40SiIIk7o4nZlkiky7Qeh0GN4zYvEpNn7ss83GGOPcq83OFCug+LcLhcvazoFNS/HV+gn6d+aCq0+Ft8s63nxxwztxpmYHcjYM+sE/Cx8lMLU0TRfkaZlu1U8c497LQUW8ois6ZIJDhSnWsdZETeGzS7PE8E71w7bH69J72U4WsnoYw0wtvrVYNuCLHOdpybqC1vAA=","f01":"data:image/webp;base64,UklGRlgDAABXRUJQVlA4IEwDAACwDwCdASpAAEAAPqFIoEwmI6MiJBgK2MAUCWUAxQwr99uOZucDble80vyPahaV2xpJm2t0nNlolgSgAtHZYwgUiP107lI+OgTB7+YPFzo/Thi4QEcaI4umKB6AhZ/ehIjtouaeZRwESgHJnB9b/edNT/1t5eUEcrp+82wDZxYy6FytsooTgAD+/np5tFM9R0DoTYq1HWhhWCTjuKNunPbTNPajZd+YXf/tpE/+kuicngocXPF1Og42aweJmXKfMh3gMrNcQEqEQMTEPG6ROmPSYybxOYSiofdHwvBHRVxc5bTHYDkGi6r8LbLOLTfShru4deyNDZDHHhGZ+xkIEiNByLZ5leMKCSiauUUOF+ppYwvyD7X4y+9c2KX4dxW2yMt9YXG/NjQAQKPkhA20seafje/b0LjuqMkqNV4S3YNZMc2JO0KYCAYLJ8wOUz1/W004fYUa8KZ8CsUOwZDDwpS1B8jkg24xhNSFbHulc9kE8EeLRc09DUnCIl1t8KXcKmKoRmMGvgFRAVcFCSzdANg4zKkfPoIO6+e8d5GECbcdpu1I4kilnEogTQUmfUmLxRkaute91el2JZe9tL+UrflhpdygvfSvavD9tc1SlR2gSghZnRbWmlAIoyGQyQ8VPbUdlaOj0tUxu7rD8K3YVE/zbxc9a/ZJPL3Fbbk8lTCf0S+5INkv/uBVCFMhF4G6WiuaHolPHE3iKHfFVmsy8iyv65jdkG3doM8o5evWklDfZa3Tlun7GY9iU89TQOIDCmf88oliRhCQuKfNHNoTtQbHR6bdbWj5lMaJvBn3cb6AlFsbKhPz808+9pNst8zkeWTZzLkhn6/+OkWnZObsomyfrkWe5isE33bMq5qee+X9Ov+pFzu+gsmb2qV/uMSQhjIvzfyd/DGI0o6m6tYHLwYmplwgnv/opl5At8dpkNUSoE8ojAwtwT3gjKb01MkUEMtsNE3RE+JEraIA2niP8iV5Z64UkW6Q+yEwzOzmFNW8m77OY7XdKp3pM1zPgdMZvcXxrU6mTVOPUwb1Tx+gIsZgOU4PRZjSrD+XKRylb/qOKAz3n/ZSdwFfHJnYg8zZ/0maOVPYUAhK+VKgHSucoJJcW69VCWPIUwwtKtQA","f02":"data:image/webp;base64,UklGRrgCAABXRUJQVlA4IKwCAADwDgCdASpAAEAAPqFKnUsmJCKhphVc6MAUCWMAyjO8yw+xUj3gq904bWsLbyeZH0EM4H3rhvkL8evIw7P4s7XDUsHcUOC85YdRu9D34kc0xuze9LckJBF7lyxesc/ypcW02L2parZDdmxiLElBxNQG1/Sdr8nw/qB8c5pBh2uKAAD+/pOrBkMghqTCYGzRf+qFgwZyzGuJ/sJ8bytWCPB/e8X0utjKXJ6mdhrIOr3FQCqD3fMOP7GNfm9wUV6PWB+89JFfOCIT7Lm1J1IWluku4+cvzZPbGZLgy6J85AkytLov6AmJi2FmPLOlFfi9WCcDvNs3tTePjaD2QCodq8lscRlwTZzQCKreX0bGpJDDkqxZzZ6HEM/vt7ah4GPzZqVixAfBgOa1MFDTKpoMTuL11+9fd+1Ii9v+TzYCKDLs2hXuWSqYoLA1ejD1incBE8Yepk5KxIAT4CUw27yyTB8KpYkrQ6fBYQZywXl7dJazCX2/ZM7+w16LC6Z5RC1+6LetPAznT3ctx+adto41nFjD3g+7+1ZmFAbseODsnBGp1Yu+KHEyquitQ7qtNxrIJtbJnxpPkszXHWSi2JRoi7zC5oGsp/Q6W23fPm/tOh9Oz4+4LNtLz4E5wuUnZ/8cpuI3eJn7XixmQL+l16FqzuB43HyPQA0kq25twZXeTGUS0JqYjYMkBnOKuE+ioYQTHzz3vRuUwmlaAlwKHGVR2RVOfDmk2MPdDesM5N1eqdpefQfo+fX9BNLlAkQWnMlPbIWa8wA4OJRx3Yh4Rv7gYkStUDR/wyLRY2KC2SGkd3T4ce/a0xFGltFERzwkL0YFTCfZdG5hx08b3heySlm0s996HgPeijmjByEEXiklMQ5KJojQxTdtyiQnrRlE3Dj2XrNGrrBotPx5x2go4AA=","f03":"data:image/webp;base64,UklGRjYDAABXRUJQVlA4ICoDAAAwEQCdASpAAEAAPqFCnEmmI6KhLBgMAMAUCUAVBusgZ75dwIzTmf3y+fg0xjQiniAiNlimK//ZI8bXVtCx52t8kMFC/jnt2e2W/eSQIlwsIORCh2vvYfLeDXkTSz3W+POacd7wl240ozPuDtzVopBCnVJZDklmrBdvFW53nPWewVbWt+rWkqRZATApeqeksv6RgAD+/uwIkuf6/LqpiQVKh7hWzoGLUbnEPf7n+osb0t9/x0b6tA3ZMZ6VkAgw4yROYXqrCuNhRUbw5UT+H5mNHxIklxvtqW1A4pTT9RPFgU5kTYBcLCQHZh1jeki/KB1nCHhiofltTk2Jx4BryB9pjBbQ+5365+Md8HlRh35XkQKVOyuN++P1tcLn1f5xx1/xZ1fXAazWyv/iCyexHr7WyWRGwlI/5LGjytTFBQpt6oISVukBr30tSBahezMqqEy2qWopVEuxqorx8GyU9Y8BF66XZTVhxZlapHS9CKa1PcyRIfcS2jYzaY1DRhfZgQtQEMnQyS8JoOSpxshyK/ZVSvUssc2pe9cFLlXv7N5RFC9xoN0LLRe5J97bhHfMxqw0flb53RGfoXZFyhHA8FPU7/x/tz7cL1R9csPLXPbBqRLpQjb26gLOauqqjCrvDzueGkT/vF1hVb1DOOAYlYZ9C1Y9SRBGDS2tCyowa8GQM+g0hqwj8LcCNenADOZaqx98+gF+arGx6e9AN4MAPmVuuNVOceIiUeKljbeLEYJKG5Llj2KTpWZf5cJJ4B+qP2ox8V+xNCeU6F5ZmsYIdcEiV4crSeb76JSbs9bmqwIDqfiie6DSRL3O+eJIjulYCm5wgg6dJtCqHlX5bvKd9QyrJTtWtYYhDr16WBXwtit9Un2HktH2X3m60N03QvygEsZ3UcN3bzU4KtqxibrwUInctMD9PajLgoR0rPRhCrqFPTRMK+dSatDibgJ2axKcmHCh4b4qR7v6a5Llnqm6kXoTWJPQMphEOPc4X5bm1hBjHOPuxoHeDdh6ctRlfOine6hhrqnI5iOzWwL4TDNAYg04sp+OAZqzwAqGvnUrnLfhP60z/2IfCJHgAAA=","f04":"data:image/webp;base64,UklGRpQCAABXRUJQVlA4IIgCAABQDQCdASpAAEAAPp08m0iloyKhMBYN+LATiWcAz2c0thNpoWfUO8y0JWtpeFJY0+gXFo/6fhUi0kkUIH+X4Qh9Z2Of7Ho8I6UZKFxHlB/feiUgwsVgZj3rcxn45kUa9X0zBiba+95Z75aDssZhJZqaf43oAP799y8VoWMvsimsCaTHZzt9HPAtzifM2BdoFF9YZQxc0j/BcS+2gD/ZKuuHJjtHUaq/iDwTbxSOnUblaC0GRC8gVeriKFHIMia3keRCq5fzIw27UtFzsEANZG/DmI0p+iOqF+68d+vObIzodq9pkOpf881yZFI5Pc4xD/45of30Q++S9kmqkoPkTVEKRd2aRoKQec+9yTkJyM5XgzBrIVvHycUj1fGB2HAldh2/nnlCSs3x8Ua3uwKhRJNUpXsErq1z+/1l/uJGa4nEojynLepVpTFDNYQimBWPpGwlte7JQ76Ud45u+HrvaJ9n4QFGHKjBryA7tzHteE3+tMvNavAsoEx+o5GlNmZ5M9vXtxr7A1Ll7aianwfYbwiticNpJjh0q/RCPaeUTxPat09ZXQ1KGTiBHntc8/jk7ZWSsZGgDfneDSaRgOQJPCvGRKg6c0WvRw0phJIVh12pLWss0975u2fzy+sTvryPiZFcJQHB0kk4+W5VEqnWtSWuJ7/K7obToM/tYYHesMaeD/+CaG2XdHvqfevXayLkFUe5uEYvwSI9WUqhmB93L+hqVvNUgfwnGzyg9hT4bQD8D5IOq/JXcvv8skE2ytPfeGdapstS1YA0ohSANUthByT0ZKXoPNTEZrMSPgwAY5Lmga18lPgMP0fYKKsGzQp6rNQJl9vZv5A/gvtHax/esLI+9fdJ9xwAAAA=","f05":"data:image/webp;base64,UklGRv4DAABXRUJQVlA4IPIDAADwEACdASpAAEAAPqFCnkomI6KhqhmboMAUCWcAyAW9bBJrF5yZR24BriuPGJ6JGfp6q9g5VSJQFttZM2/TWGgf2UjE/jehgoH8kxz6aDsjKNiIw1yHmDvIUP3dRJD7p4OgAbvyubWYtu88FmHgm5tr/XgJNfNHrpn9ELwP7QqJqvvCYCuMG+x03saOx0mykIAA/v7CArt6+RpGUT1EQboAWTozWLE7p5zZK94Qii0hTnn5XV6kxV/v09LPUvM2bjMhwEIAtjKQf/6Q4yoGPHemXvILhBA45agtbhZWSpWLs6Y+pCCos3kne7vxc4Jjg2o4RWDvw8WDBtvdbAeyST/KLyG1Cg3G4PI52029gxA3gA7kwSjZ9yKG+H6Wi8EaOenpBSZbxgxEqT2vS6pPjRoq8W2rqJx5s/YcqFbOtF1qEDfRKI7qAPCgZPV6MWX69z2TnBg5qOF8IQ4nidI5gTNt7owZf7b7JPrCMYzIC1/v4DSDWco6t2HrH+9/LWaFS5/6kuei/YKuOeI5HEn8B4uvDaWH/tyjrxFIe6nzrTM8QPnPsHM+Q93L6TSNTgdzuTTaP6X3T/9A6gSThLr+aZiYOvHeHLmArcxVDq43wa2sr+VvymtE+agEk1rzytuaOByCa/psGWfpj0pHf2I3XjLxkv3nxfAwn2KVY3+od+Ji0DSQqo+28C898KDes+U5cJiSU3LGARBkItSVaZcO+3m57xBx1vqrl0maPgaateTve28dCgAX4LcINmVC9rcXLrWxHsLSP+H9hb9JBCo2ighd0JLdKRNf1sB2WBjkduEDfet2DX7FWWCHNRae1kBYmg+U86CN/9Vc86fpHe+ABlaWI5IuO5BilC+MM+dhuLJ59JwMsAgpq/pfuCe0XOLRdZsWB4Fn5O1i0MXYn16izn8yRJh1MLWUFZW8eWwwJlrURoe/Hq34+obJDvJN3mPzRqmrLJUgIOsAHSKKyPd8qkwO94cHvc+KgSOZ5pyBZKX04UE4+b2vItQA7bfRY3WgYvo9yv1RcqAMTpYq2jMjRkwZBvViRuOJAFrDfoIIGw7/4BXzV1znoiwG1kK7PiRcWFQfbgCp0m6fkQdm6eXyw5adsuMJm1k8qU0RRnqFuAQ3tDjZTzNPhOJI5tWJK275aOhy/w8Vwq+HH82I1dh4lkqTlC83i57sMxXqqLlrMr1mp/rdFUadFH46sdCe4/b/cM1hQOxfY5xADGTw4RDS5eJg0valdxSuR0zdjBvBvdUyedZLaj3b1lmvSByJmrmW0F3ZF/as4V1u1UO+vXp2bAm0f0jc+PdrWmFVgtrzxCxdkkbC4Iw2M/Pp1ymGZUm96AAAAA==","f06":"data:image/webp;base64,UklGRhwEAABXRUJQVlA4IBAEAADQEgCdASpAAEAAPpk6mEiloyIhMfqskLATCUAWZ3lgbxZueIbu3er5BQI7SPr9GTW1XnPNTTNzS/KB8VByP3I831g3dRuxA952/eEnMim2Si5UUvD812MDAkYkNuNpzMQJAb6VIE+295qauQd0J5/XKqGFare46VaAzjcn7Sbzm1C4XiEAFxCu0ZS3ITIeTtAJqedXxJOQxSZWlR4QEgAA/v8SAtnxDSS/mqBrAmmmbbNrcTzvBzCTQI+TR4CK77wKi2gBB7NI0q5jyN7FT//qf00ml5rRQnbiH+zbLpXdEIT4TOzwmnKk+YKJ+0OVJ/7tvkf5y/nrbg5VO1hH/SBb6xm4GJILYiKfRIslotVqgWpnqr8W2lhgkIla3OtfBZgyaSpZkk5Ay5S628lHaQBa169bJSAHcjpDL0Jw+unpocNA2H7cfbgACe67zapB/CYuKfRJSQkKEx0z9J2GXxxQ63nZM4QLzv7rLFGOkVtMB3OQcxwA55WEMD/y+bkztRWROt1mofPl32pUEQhVx5whtAmtqrsCzWSOKhvcFqb/7BVFpbs3usDRsk6cR7JIP5ptJrrmt5XMkzaxpnRjjG5os8ABc5lgU/sZJwxm7hLyQujNeJ0WuxicWUFRe2JpZGjA6+qEgzuX/1SqqTWsWi29f1OG6BZa673E1mgqbul0sWMQc8lRrJglolAZKQyxol5v49tJadeU/B6Kf4sIQqiwr9EUxSeO7dyOU9LqFs/irZeGzLOOFkInwmv72TGEiLspmGQnkJKzoDREEf6ZzJw/oQflqNhCzryxJx7H2Y7G9nMno7f9ulmbT6Q1vwf1REmW62Hhfpr8QQjRO89krVf2udchdGGMOgSTq8jld3gkai6AZncz9XGIYK1VCoNX4M3kldvMaAcrRezgyj+EZa3xm8tSkNbByEj64f1W+bTX8tUEDEuMsPtCWrgUAIDkjfzDa1FkyrzSrZpaEiKG7vkBrLXpQyhxcT2sI5oNgZwK3ehRUXNJiCwIyqZWWDzipeiBr0Hdkrdt4+y1ztwj3KvGKC82++icUSWtdbVr6gfBdAoTCRedGe9A8AZ/LD9YEBqfZlWBztKaC/48vYHVr8JCwQjpKFH1h1oZU+EuRie0MCOrVYHHpg/5ubtFWg4fbb2NBtjBqDLWfthgcBTkq5Zzyg2XS9kLhiBSxRjSBFrrj+BZruGdoKxK+cdiDcELV/L/8ygkNrqxIttJL7gRtfcwI8JJzQtCA6pD3RG6jXGrkTzYFiT8w4tk+kz6il70KhFntAHNB2BJoLn5iOilXc0CXjD1Ue29AJGPSGbs4XT4THRCunvO3nz3PuPQ6SVf61j9MaIh7+Ytugs1cp1BwI2itAcUKs03tPZUuCOniIAAAA==","a01":"data:image/webp;base64,UklGRoACAABXRUJQVlA4IHQCAADwDQCdASpAAEAAPqFEnEqmI6KhrBVbMMAUCWkA1NAyU6tQzNoVzV+sOvEf4PmXo/T8domYK1M+Nge2cq82Mnmd5nEou9kXyqxJYTfatcjABbgubzn/7YW944kAvXwPMUUZG2PXMkoUdqjZUGTe+gWI9HXE1rLdIgAA/vPBdRHpPg0E52kfb8IG3XCpEPGBM62LZ98Gwfb2z220dtXLCQ98JMXOJN7AcIDQCAabO+hNZI0wXxtF4uy6rs/hs3pOdt8yBmGDd9sv1OIvfJ939MhYEvbltE6Zdbd/++4/7Y/o99LfXbg7Hvbxyr83/fBbdSmo5trHvMsiPnlbWdvKwP4bJCgsPNWdvT57FLbYdLUDdhWSMJSRWHhk3Y0wLBy0p1EH4PBIkPjjfKG0rWi1OwqNi3kEKdR5OjRaM81TrWyr7lD7DICxXwiy4TfOzA7Ni7N1YaC30s6YnEm6MUVM5TZHmxM734Bl4ojnv9HTZZvUcKzkQP+dw2i1p9EF38HO9dw9aXg6zsW1KnEC53d0na6HSrROq6X2EBY/eIH9LHCopbPTeufxn8h2VQwfpg5Rh3UQMvXlH+C/dIXdnve2dVqEQvFJEOwckvQ81r2IQSYYydVexR2t7h6ldd9SBDEFlPuaMHck5vsVEsBbo0NB9z9y0in7Oj6ewNpkuOXy0lbBZkhzvW6sUu0jNXuZtlgaTDzGyUqZjz2m1zdjTXcqk7HYr7EaNwMR5JkEgeqggaOLhojggKzZSbTEmbrGwqBtJ749JG7Rem/apPNBhCYFrd6VESlms7/oWsgYBzxOTTCrKJv8NCL/Uqa0TPVXQ/SM9kcAAAAA","a02":"data:image/webp;base64,UklGRloDAABXRUJQVlA4IE4DAADQEACdASpAAEAAPqFEmkqmI6IhqhmdEMAUCWcAxVeyroX4Y+TYK8bedzLd0zbPyt+s7Vgc4ygjjlzs3vvQAif7gV1iZLye/ThHcxITxS55S0VmYOa+ms4Cyaec87vtFn6jNryabTPU27qsDyQVBeRr9dkHasnEazW7qu0YEWiypmKprw8gFe6AAKqVowXUAAD+/sIDpqRsYQUpW+CeEggNO/A0sbVquwM/MOQC2UNYa6ojLA1WlmL+tIW9/Abcf8/ld7Td+N2jA2FlB1blH8vsvWkcD7SDw1/t/cgeCpFmjFyvIURdeoquo5mFSJ5/WLrJ9xdQHYvZYdcY8B6WpIwtCXK2SLeO4PE4xmeAB3iwYKccCy/9xuL/bEOJE+1qCfF1Drs83R5BQRWFsS/ejudj+spL/0UykkdGVA6prWkS6qricNAlSs8zH7MyLKZzouyZQ5+SbzwfrDqfep6ii+MtwBax8diuaDXCaawYJlb84zTtYS6Y5fMF1W/LaBTRzT78HUlXKQ1vQ43HAZgvj+b7PsbE2Z7FSwHdjteF+CWK8LkCfHxQ0EXh/ZORCAiA5ES037k6H8wBqHMHo42Hr6PxzcfOhFfrkuTjx8J0g6cM0/xULzHzkUWw/XmLWn/zebRsczWH3ANf4bUDPaMIqPSa0sRqBe5LiRBRAlbkPNvsqeFi4zppQf46oZ+QxsD10YeaOU/u4ViHoe2WujvX1ufKpO3qH/o/h2+0+rGDN4t9ZqImnUVZ8rpYBvLuG5GXrErG/1XR9csDALq4d4tVfmTyuLQEyxKsViN37Sm+Tw7TZEk1ZpzabmKXd1DVgBYaMNcfwLdrL3r8JbW7blGNQxacsMd1D8mN38Te5Z6Q6yhp/bzwqqsEw2h4s7NDUfWkrbN70ll9kGMXwPny2HVXzDs+rV3DSZ6RYtu2WX35GJKidiSSzz77HMAbCbVTadt/klrbowyRrJMf8rSS/nYXM8WKyyLhe7Q6fZhLhnauBOhqxDH4VF3PM8v6/qE/RmVboJre7wCtf+1ec16hMGmaPcROjIbDb59hIP2gTlyZ2M9QZ3daBqUjmA1iDXzX6r9t49GCF9crfjO7SScH/y938rlg9iA6YIW3Ta0i71AAAAA=","a03":"data:image/webp;base64,UklGRoQDAABXRUJQVlA4IHgDAACQEQCdASpAAEAAPqFEnEqmI6KhqhM9EMAUCWIAvYucUaovoStvjzyreZ73fJsHWNWvZl2aeNopW/WdqweCjBKVTsuhEIFgNFm7VMbfCBQLJ1WKangr0iri5ziwGDScgATWRhvh+JK3X0mel1y4Ee3xD4HR4KM8u/3a+YAjHlArZ+qFMU/bPQZl+M6ae13uevBS45BPiAD+/sIPGEXr0rLsK5YEfZS4Y8GIlvH85ZwJpjZy1aNwpYlDeQoAO/CbOs83O6qk3viWyp3PLtJgARzL7GJC2N+lM0RS2dvKRoprosOKoOZUgPqBwvHUWVSIrEg5M+/fb2oNZehmv5Fyh23B8yNV+rX1hllbW/5O9qnknLDmborLYxJRkNCpuGH8UawFkoz2eOQMUvg+bXK5yhuM9ECu8ugwjkCTDLFpz0yhl5RIxoh+xVJuhZtzFkFhRBMbe2GjktViEItWCmZFxHAg/fhwHPXzbhUIQPz7Y0p+AtWshg/u2RdmEPC4XDuQuOweDcPfpoCghX0O2G5XmofQl8TTpQwNV3AhhiOSvDtxZK3djoEuh81jZct4nww1Ku62L2ez7pJH7U5+pnQF2SXNZS6/7rpwVJRUxIuuouU/n4VoHkCIZEwz490j099cjXWSoBZuW7poZIAHbznPrJ2orZMMyRm1RX5tIRl0eaXK9izbsuknx0v0aOFKmUDEaXIMGxVXwH1CmJ+RIPvj4ca5QBH2cIoJPg2FGjbsfweR+dFvv81e9giN8I318783+Hef2RQBVmOAp8duzFCmQqJwTDXJFIrkSXRI3e/hbabO8lnavXmxgjpzLF8pvIuXalVaDYo2uDauBkSjz+TFNLcGCif2J8DJ1KVWN4kgI9eiVUkoY5681Y2T52z0keczC9qyDo80bRQh/OelfzcmA7snb/Tw+whTd0FwTMa1GnG6wNrDF9BaKAThRzjlZR/jfQc2KqYfZSk+/kBW4izplYWHke0hVgaiKNcoWmtmoe+nbdTZofb4zPfk6Q9wgHlL5Kuv84PTq9xipq1nEnAeJftrIk8/fwrB9Ycbbc4Ip+9t6TNelUf2KseV09DyULqL8sx/H3SrmljAOoImEPKuE8Baug0RY2g/uGGfq8EgoV/hb120ZqSs7nna9qHZNLPWUcMGhlqAePM/PtwIFx3y/BMevC8bq7PwAAA=","a04":"data:image/webp;base64,UklGRswDAABXRUJQVlA4IMADAAAwEwCdASpAAEAAPqE8mEmmIyIhMfVckMAUCWYAuzMTCcyRbf2MI68N3b6c7RpyMCgagCRDMG6GOVW49/nxUHI/Zof4u3J4qe9Je6Lud+pwZkjHqpYZkIr5aPfVn5LUqQn6fL26bsKJ6+ixiysZV/aZ+M+BeNO6Cx/nisQuB1YLpw7wFCD6oO8thES1bI9Csl/fGeH6DS2kzTO6UH2xNRY7RwAA/v7sDbqWkAzLi7md8KSqj9ovTn1MTCXEDhpPnsefKuC5v3Odo6yFC9m5AMCrM/0jtCSeTCVfak2USxI7HIy/u6PXartOGg393S/osvMoqpO7XLWaKH/2vF7+0QXUD7QW0EhRC+kM6yGAJy9Fgi1KyJTr1uIzkQcTAFuKGhfDNyVfo7m2+VCHupza8nsptEwNPnUcDG6LpeXU/yo6HL8ATDB56Fccax5ljzDiQn0T1nSGeKRKNEni1RXq9lhcsqwoozY179Y4e8pBlC3381ypOniQupSPhnqdmcUuH3g0F3m6e5DIgyymwipuZAGH6d+lOR88M9I+DI59dHb62Cs7xWshX7g7D+fgHm0OW89J7ZGX7cqV3s1BUd/U+3kukIj6epZmD0y5E7+8xxqPeSs1UBi+nvH8GWhtBbk51MTETIwv5E0dWW/HivgcJLuTfsDETbiyhbzd8dvrZOsJaJtJkbMQ6Z8KBPkXS2lFY4RmtEGqLwPGZwt+2FxlJZwUExJOS6FNEV/zbm0TV9ojY/Uj0mBjA+4IIwGx9r6O6IEPR7mTpctUfogMY/j4z8YVQDxQpQKohXV9Jm6rmGgv/jCk7NbLbhHUpWmIsHBx1t7In9EGg7kvQ2VmrhD7fyZ4XcjHJoq7/vpAnLiPOGV5VLTwDqhvhpPSehduVUAXw90Wc0ZIo51mtFmZVgV9nW2R40+6DdhL0c1yTvtOwQ6mzjLTPjXoZGdXWqKG0vr2O6w6OZYwlnJfzKMKWUnQG6ztGLbqgo5XxoJWGw/7Ak+IySIZlT/gw1svu2xuJKa1PSqO86b5cm4kJFnDlDe1FcANd1JSUcEgb4kQ8xH4a9kRb/HJIoVOOVdugj3b+khezbjDKZ8L8lO82SxGPr5HXGoSPG6dRsbgp4FgwcyVESOMVVZhow/uo+iS5d1lW5sfUSxTXDkFpSasSf4mJYQWCXj4qbyuDdCEurFKs4J+HTWoRQhtJkvwycVaZdHKlc6o6QEVuH8QBCguEo9GyxStszAkoge3KInZXwKJ3v1BYxN80GC3gdze4y+YzqdZDzvMAAA=","a05":"data:image/webp;base64,UklGRjoDAABXRUJQVlA4IC4DAABQDwCdASpAAEAAPqFKn0smJCKhqhZpcMAUCUAZVWshIZWjeNNNay6aT5Lfqj2CUrtdFsOb92eDTz7XPcq/zuWHQhNIW0wBrmtlCGwrpwHN3jiASPpdi1NQa+budFnrcDlaBqElzrLeF43iu8+aLoi6ODG/2QRZB4yB4UhPhA1oMHrqcAD+/pOQfgtlkF8r1DkHtLC3VzXWJmkHmp3yCoNgrhNzcAfXjBQS566V+7NNGFPYWfCXg/6pxNhy9viJEsEixHyW+pip/9qI8zia9zGP0zJL9R8X8rL+sSskPDM8VYvLyiu+jSUdgxsIG9XMoVkF/y5xy0vb2X3oVGC9UN5cDs/c/LtKGeZph7HMLycRtUWvEp4fwLtdWnf3dkQKvZgtq4EJ405n7q62RMMmGya2TVCHtpZvIni+hnqjTzaN5cQjUHDoC0eo7Fcv9C7BOJvntawUHCVLsO6rzF0T9ljzWxQ1/gbGS79ycyohjBBPDA1Y1CERfVNTuLlzQ1uFdexrAMaSst2RnaTK++N7fLGLKITZC7QdG31p6gRpbf+WIIV1b7DkFP07yDRhR5GMvvE3W/Wk4Cb/LygBDQHUtTBcYMQOYCngbuYvOv23VH3PXfjSVnHe7+GX67wQ80jAWzQKeCQDI4R+brhy+Dl4s5HfRpet/eoyM2c8wKLTGifVGF3NIWFrljPwsMT3ghfqYobmNfJtFeg3CR1YjrRQiRuSZqU45t8mjA9bGkYhV9aXr4IymglhbmuBFvQ7yIsQuiSElMmSTzF4rh5VJBzfMg7EgJJzbDADRKWXAO7A1ZeA2dTzt6Ixeu+LJOCUIozL+9/6ABWWRlg63WpHVQ9NQh01fWLJdenXpFIZMd8Ih9wPjBqnPsWafx+Y2XSrN+mjHeiRKHVM0Hy43b5LTJoX4HK9XK6elqmXG3bEQ+0BVTmCUX2sEbFPVDhlsiCN2jLjwxMr2mLQ9M0lBYRtOQQ/rfbTxBeuIegmKMKxi+hFev1RdTh96UH6FVrXH/M2Y/sPxPphCZVDQMLGjdH00XBx3MssfjMp0rPzR16pPvA7UZdHexeUDZIboLc9SlWiAAAA","a06":"data:image/webp;base64,UklGRkADAABXRUJQVlA4IDQDAAAwEACdASpAAEAAPqFKnUsmJCKhpgsQwBQJYwDAW6GOyHrlX65MKjbfqRXbsg4BYb3c/T6VNZ0MrhxaUceoBtd7lamUL9t9o7dVJ1HqUkFNCCBlQgcZYacX8EgPAS8vEZZ+c6eUnNTCa3eTHm+1gDnZ/rgqcz7Qf+nGdy+1hIdhm/caB5Okji3eaQAA/v6Tj/Faemh4QdoEU9HFX+bs3oBFeM+lxUpqkjSwTDWQnGhZz0A06/cRxYZwqElh8+RU+ezX+WPq7d8fXaSnSMmv/zHGN2tqds81R7b0fOfcjWiofNLUnVdnKrQhFItihdeCSK1QUzguJfh4kqlQ+CyeskZ9Qe90YZvVYydx+K1LSr3D/uCM0DuCB52PHpV7M0saxrjQhA/1tqi33BgQ229i7StUw3sSByMHSs/D8YnHBdjW031o8h0SEZszOsuwJB44Gdx5e+2zIJeqh/pYot8Jc3AJtOPYn/Ls8SeV6ohEp9nhhc1wzGuQPcjJaURt7sNOb+2foH3Unyot00essk/9hJwI1CHJCXBbSUSlWYcTKs7ab6NTe7jYZSStk0Ca+o51vHpmsKiDT1eHVOH2vnKTS7zQl8jLbe9xraL/6L+xZDfw3sYJvKAZ8edM4Njd4GZniZPaBzLwOhYYnn4L6NXlMHiybB/lFZIffX+lbnI0jPktcylpbzc7WepBrhBJK7X+a5wSgKOy71/RQS+amuX/6Oy4x6PbtMRK8T9p6HC6mOn3New0/wwbv9SoPp/nP651d3hwWoDKvVdF6Q1TG3ITE0Gcv1XC8ByzHlUi5XOVUPZjgy9c2OSH7yH6N6WTsiJ/fEyowMNHcfXrMZhwgYwKLfAQ6m66XMKFQYBeTQwFde5bkIoec1bIcXvBqXjBtJgTeCDrTAzDthV0CDy0zk/ta5mWKKYVKUp/aoeVrdasNH/v/vX+ntSBl99T9DyhYxRxmyXxu/PCQtHbbV7hJl0bQJ3ltI+nmKbmPsPpCFWdaGjaC10M9Ss61IwRy6Soje77p3EdaX9/RXUjWa9Z3j0Ja5xwe62vEiUW3ABfvowKnM9zHcGItEkYfv5mMPHyoBn0Kkl4AAAA","o01":"data:image/webp;base64,UklGRrICAABXRUJQVlA4IKYCAABwDgCdASpAAEAAPpk+mUilo6KhMfcdsLATCWwAtvtaPtyRbe2sokOF/6YBSb3vhVXXPmWujJQow0ibb0N0Ave80SIkZMwL5a6Ycy7NZ/kAZoxWzPAAXJTwA4rKJ1JO+0Wb5y03G9BG5vPNlHQjdFhYvE/rRP4w1mk4DeAAAP73/DTMfnHwz4elWMLuNgKZx/v5G+bPoL9VZHzG34yTI7oAqBiN0zvHgROnm2NtaAkxwvoMfoYi2R0toj2eCrqM3v+p1iXk1SoUZqzNeCpHzoDcJOk8sX9xCDZOMf8oiE2f+f+E08dnFlsYa0IY3r/rwVM/9MA5aXerismFvK5yykFOdnpKwpcFOYM3IhFLTz/wJCkemHAL92VAb82eJgslZZbqsfvDVf+DIq+kxm673zq94CXT/YayleGP1MBOv9O5fNRmzpTTmczAze0seQzYnJYC6QFzq+hR8yLaGEPPVl8BuvzQ9bGbO0CKhdL6sdLhp+z54nUsro1lYQJBU7b5eWq6YEAhwsKedWLZPE8HCJMpoe4vdFlXTSQ/30WjgPUhswyPUKVgvEeyrO/unN5ulfHCtXiQnhKs/AzzlV2K77nr/IhTCPfhB1C1O5rek2DcFEHJs+2+/cGccKXlCYFP8oCL3qNtLJnoAdNjKQ56f4/e9EC9pD9pcMjsfR++B+J4c1HNI76sA9DAFGCJhTvu+GDn0UYXHfCFBPvi0sgcJeh5DYDZ8kqoR+a2P8BfACiXTUqSZ2eu1+PamNRRt2nBHkjcy1nb6P7BX3latCWQQ3N8k5/ZmFHIcHqSKkcsf6DybULFxNZeAAV3EaYCMVi7QFQNb05cWfI1bwLYIwY42UJ+75/bqLSCq1m39Bo1m01xlQLhubEgFLM28vuj1UC8ERHvEJwlAAA=","o02":"data:image/webp;base64,UklGRioDAABXRUJQVlA4IB4DAACQEACdASpAAEAAPqFGnkwmI6KiJBgMkMAUCWIAxq+mSxlpQev64DO4A57RyNrJrfkqtAXk7+EOlWaLUHzLQk4BlH88/s6ARAakYtiz5rFYTbwp+t3giWVm3Xmncc9xFcYWbaMpPhwQUS0BQ0ktcEMrYQwmj3CN7W6fG4Hm/zbcxrvh6WyAmZV87vqzMYAA/v56RA6VLkYaVDFVwE71IUE4Qbc3LJ03xzuNAjslCbZ0BwPx3WwdZ5Xp3IyA5JOlfD+AV9QHu1dft4O8NsrslaDdTlb0T5DfSHsbqZ4iiJRj/8A6T5vehfDAyrWf2rk/dbRJBBSftqPeVYfFykyEHqIO1XdpeTW2C2RQXvTlzHbP76nVHpYLByhhkXsoEKqWqak3W2AK/RjLaGFdT0YKwnvgcnM2zfDDDmwqh+BEnd/4/J9zPeS1Yyeps9KtnwIvKIDU5yf6aqbeeXpR0Nzev5PzWYY8Ep7jZKF99mYyKd2jcmMv/kIv1Ry1ROs6DbxzPGAGvimmAzx/tU5CC4dcZd8h3bN2kqRj0ezy3bfpdSzqumHK2x6Mwc1He+rxIn89buXIegY5eMYFOjQzzuj44X8aoZKqUiuOWnEI1ltZUhlKSDOkxxIXrw2Swh5FvcNDpxVZ5GTR/XV4FS60mrV4i4wYzGj4oecmpFR21auOkpR2I61AL0MjcikoCZvLldJ9iK2nlTahTGP7EBqqO5YcqF+dl8U6QRhFlg9ucEOfM8/kiNkpI7IrEpR8L/RSUojM8GalqCcFVKKr2klIvY9EIa/1HxlnGYG4J/w5zSMTXH+PT0yw6pJ95m2qLVT2HfxZ3z+3W6ASkSrWF5zjB6ETs63Kv0jzheXO7y/ls/vT+me7AX1Qj/JUgvnpdohpLFVS9/DsSWOyBrjUIalr2j7dCKqKcuHiCg+Uq895tph/acC5cDwZAz4RKUbJ7HzBK06Z2pFA91zfjjDjwSsipt2ISzD0V08XeZFKSH3FHlFeuLTInv5ZNvMHNaQsi4d3nGa+ZalCvtiCayfGfdN5FWuNWhhjKEpZdYnOtoj1NiEAAAA=","o03":"data:image/webp;base64,UklGRpgDAABXRUJQVlA4IIwDAACQDwCdASpAAEAAPqFGm0mmI6IhLhko4MAUCWMAucxDMAgSHd/SqtSXbxfNcFMwPgVpfZo//g8vr7VWbXRLsYZ395+hlVebJbXF6LEcY6Wvp2nlQCL8sPEdlzGFLxJB9N8Vaw8BQ/O9JOa2gDCmoEqN9Y9Z3A/HzfbnJvBdjAL7zNGuWNAAAP71XIS9JKb2G/n7lEqMXG/QldqjAlaSzEb+gzTarz7/NfEmPJ1DqXHomABarvY9e/TH/g88J/My2PR9Rm6PxyEO2IciXlmV8EB4u8hUt/4IYP97sER75VP3s6P7aER8wG/qZH7MypZMvhoNLckknURxtGE2CSBMVbns2lSE78eXqcV+OCnHNZNzjBbiPTKNYvrABllNyFHRopWiAfrAdGw6gHhSVmbL317/X81SRcUqgFLC5ckNus0d0tQOflxfYvr3fNiiJSWluvu0VhV4QSO7ccgbDkmF6GOIXelwMXkxbnxA+xnaglAANo5KHSElX3BIdAKeEEQveF9rhvlTaeUc15r3J2HrXxpqADpBVpwJdWLx2Qq0rTsiBQ8Qm9ddgjj8PhJ6x+Z7xh24YU+8slDvpRIcmyxtVS2o+iIALqL7rhkPQnDN1o/ElHEhJNrA3aPfrc+kXGFf9Ukj5pgQFL9q3VzeKnmpXXfrbT9Qiw/MNAzfdpIILgndQliHolZ3P3qe58Fy3CT0utrFe1Iv93XsGpz1OBdVQIXj7ZNc3P0FzWhs1YPqQ+Dlf1vjomKnK9KI+3Mrng00emJqVqtcagxyLb50+FDrCpzSm05ESoaFxsFwYUFmL5Xt9cHrEZPpMqmBKsMqbzFOw4mi3rfymc8TidthXxdRnrJjlrnvyWiMZVOb6y5LrHGZCqdfBYKAICLlH+At2QvYSOZSlJTr1acua+t0PIb0c2M7UwuwObwIzKjIMDsX7myMDO3eQQHBAoHyguSfbSIYf6O363s6rD2qItAwS2G3yamPbStSqEJJI7wzHLua4MjEPY5SUAsiG4HGXk5u3vsN0Yff/cBqYhLEdJMVEGYAHrVcfjtkR1Txz5zeWcsujmV8n6wTeGRYQ3iCRex7LT8izVfc+kjLgbc0dgtvP2qgL5CxHvRWAS7AwCwg35Bup3nr9BJ3gXQQt57AI92QvusNb5htmV8gx9NMralTwA06yWFVJvgEaqw951pLD4Bpm1qjNZS61HQOOsGNQAAAAA==","o04":"data:image/webp;base64,UklGRm4EAABXRUJQVlA4IGIEAACwEwCdASpAAEAAPqE8mUkmIyIhLhtscMAUCWQAuzN2UQalBVPgM+Ld128912Fid59wyriPr9G7Wz5ui1GaZ5TvrT2Bt1uas1uMDvyj95mwceUOtxZTnXP/uZR4MqN6b4Ujhi1GlDfGDbmJpnX+OYjeRtPDcPAQGw6BJquupabLe/ICMa8nh/IbJHXOLPSYMGkWbWagXGArqSLn8RxExx3ktYZ/fXzAAP7+7ALan/SyoPtz2fRDm9jTT9oOzCV9RRjn6W4XnunhdDO5lKytfj+6CHfE0ZLvJnuv8HMckZQBh0qXEeeH4IepABpul7rVIIxuPR/ITsasUqukQ5/7KFowFrKJ9BfqXv2ZGlMx/kWtjSGPoKMK9cOv+qUl3yoUuXs4uhTrCPhZn+09WtYfa/w+NlWzYyj3t5ce3v9PIugYvhp3FOzimv9f7sOXa1Tm6XYqpwCHczDZ3PmoQ/r8kzKZ4Q5K0jBSC1lQMcOvH5oA4IszsAi6+1mwGAJhIsg9T5HuiHUmQIAlNm2AteD5An8MKjnXEbYKZHugUR9Jq6r0f38IcLkU4HJFtUKNRCMksvDQKF3qsj2E6nCEsQxDE1q8naLUe+NZos91Befw8t8gPlHi3nBOWV8AwNfXIWt9E9CAlJbDPgoR+iFVDoOIPnb7Ws91jS8hIOkxHbEfLMcCNxA6WS2pyvhzcJPQxMkWDBl8ZXit7vCjphN7xnIrKQyzfCQuWObfxf2CCs0qKaWJVzzXr7wmQm3B8RnfrcyBN9IX1g31fM4itGPWOptq6OXa0AHR6tisaUvhJn15QEmppW6pDd8Vv+pjxFBC34qSqXAGGNmxhL3x6t6psJyQdISKOSJTne7RLMv9JuP+Vt99lH6LyC4CjNLqSD5jDoHKgAP/XesgQpydQLhAD1y3yn+3lIMLbtzuBdDWqg8DCiL5KRgO8kUJYgVRdYsuwSt1d3erHKiieCVE35iIPfSOfhJXP0ElGvOy8MNCX0tMealfiZnWZb69cwiplLmWE7sA5f0vXEDX2CLzI4uUbu5aTNi9QAf+8tOUX6ZqGZTPgNDExNJd6+1DJ/WuyDV5xaY+qtJXRmkb7xXwgr7fCkRCfNYBK/L3mlPHuiOxzaLYipqoa2K+UyR0E55l476P6liJD6HlpcKBuqoh4wXGa2CAbmEelil6aNlT9pzpGYpWa6ZYylAYy31XsrbBzgN3cXnXmZ5DhtRRMUFHZO0+kvEhTqDNIir5jGtmQaDP9p4cOTi/3WteWKMK2fnrFzcEl8XySv2Qp+ZNHJBZrmifhKc/5ymkNzVRDqKKbRXBj6MXk81s+NWXEm3Nx893C8p5PEQGQMOpDijFXic7+c8cP/cGqbBSxp5TWorVMsdNXsLiIpaioHHuAHD0EIHnR683CgSJsJFKmGBF9Rxd3hAn4dNEX3btZmveJB7Fns7to6EvonWIO/1+kttD8gluvbC5rCXrFeDeKmQF8QupuA8YC4LmOnNQAAA=","o05":"data:image/webp;base64,UklGRo4FAABXRUJQVlA4IIIFAACQFQCdASpAAEAAPok2lEilIyIhNf6OYKARCWYAuzOSAOG4B0dvdzwGm77y/PiOZH2JH6OE+oUYvZt2V377Ug8AdFPfQUAPEzz5fVfsD/r0zrgDIsNIaPN5vLVIPAVp+uqZ6Tv/S52GRas0vbk2OLz0n6milSclTomg/ugbbVm3c3vIbkanfdRfXWTjrTXtiaI0r+i8Fz9UcJAIx/rJqHW32rQ8OcbUjQchHvzjMSMOaOfTIZgAAP7/EgGsC5jueyF5mRmB3PxPUHzt8lU9FcM+awmoXsnLiik82h5cf3RhUJS+X3+aMmk6NTMVAi14smKKym+CtP/Efy2Kw1v4FziW2V289/CbahbBzPKI7Gql0dBDbfUDTlPXm/Yc67zRevlKfvEYjl9AFXVmPBOOlyFu+Re0by1RDWjn3im553SdB6tq70AdqdlP4bo6gfShPMETssPuQmNMw8lPIpQorbCL8D7rs0yFpc/gSed45ZosYPcCOOM74p/kgkmjtzCc4QfAesbw6uTf9/SZJufJtXsjSUOQmNb9fFb/Yf83s8xVdN+X0goOboml5U8fPn9Poo87GuhWrJVToYgTufVgebVDtRw9zHJJcK1kbwJxHT9479xdiw4AvBT+FCDFHX6KltkLEURvDarRHhY9H8QPmx3krGaqIm24Ifn+Xl9km2xbyTt0aMtHyTBRVcW8PsaC1SpvjNsjIRyTdZC/ydc4M0tYnARWzxSzkFM/WQUhlPilW8caXtIg0dCcGudWFNF5j9ElbS0EFxxEzJvmP1ILI81eolJ7WtjPBnG1jmkckjKvebbgTcQOCYfkHSi/H6JTLk6bd7Ve1EOT3P7VMMCptyZVtzhm5DPo2SDU30QAMxrqjdttBz3bd4WK0evIXyjYUJQfr3vJfzl/2KzK7tttM7fOhWJUQVua3dBZwWFDmOQxdpgPE8XJtgN16543VArg+h+f1mRqCs4RqKnzy5WZQig/63pqeDZGasKTOSCXabResBjnqeNf2lNLxK8CbhilqNmUGzoJPoX+0eNaJcbQ2vZt18tfaUnE9jV1Own2KezOUBPV0PTaanh9dYnVHPsapiDGz4UXqg1U9KVxdxUIYd2DrRfv4hKESZmgNYGx//4U3zomxHg0LiY+fWojzItaZ0/QYYNNzr0U1jPLrHVZgjOSo+eC2q2tqbCTD2b0VMJcqdZlbKi5kGlSNfFEPQhA29V8hIVIcGlR3Q/apgnoQVejaagKgpaqTzZAfEyuCzu9eehqFhDd0BgoimCJvTKZv/kQG01sF2e5s1csRgZIhpLEecrRv5IKPazmDyor03A/ric5yizNTTel0AHAXVp0pXcWjOTVPXw7JbM7uXrK/XMDWt7ZDUVXY53sE9PTXIj7VzTtkMwGgPBDtyq67ZR53x2I/zmtwr6D77aaX7DFsg2Tg3iZpCaOduBsI1eRzEx6tb/Le8UvmCwTNGlt4g/f1g6UvTwXgUbr0xwZSmbepIe6QMc8vloQvIdNuESPxBTPX6xwrUEf7DoeV6P79SvOVRbaLp0m7K00d4dzGmAbCk8sLP0QH+bhTRARYG9I8dLSgXy6zOR7v04vYafi0PbOoc/VPCEHxvxoY/Gbl6zqZUw8sTswVvcuqnAYdVLvcEAhUHZdlmI75eFlMnDabsjUXbzcTYr3k6W3PDWmpMtq2F0YTtqj5a/cjj0lm404duQq9sLZlW0bpP+kucmY4CdhLCDlkJa2FN6NjvOqKtJ8gIF7AXaNF0uKTe0wUnOhidI9K2n8r7Jb+GPPFj3HGXimowuxCGBJya5fbxVEs2mDJA8uP9obo3ItDj+66V72qXfnmXQbeSLCaxGl3vhxE7ztstnD71g8F6EldZJuvycrTgKEgAA=","o06":"data:image/webp;base64,UklGRsYDAABXRUJQVlA4ILoDAACQEQCdASpAAEAAPqFInUsmJCKhqBgKqMAUCWYAuGO9ka66Ron78Czbvc/gzZjC8b4TQzOPJ/9V+wanNBxe6CtRNf92Rs1IB03L/tf1Vwwf3qaGnSK3TWmfz0w5zvMXB6KucHR32JXdreK6962aAZM1MvqsxtEHxmt/SgLbL+xthRQ2he6YSJw4C3Wett/wrb5fxaWs4AD+/pOQinI5/t/vPn0qOCbir/cy3NaQOlsMVJfFD8uR+MbLxdlu/tTvT/g8tAAtyttrVMRkruJlqLy/X7PkohezlxioYYqbsO0T1Loe1apTHmde6s5TleRRgvvY+wZndu6+/kNjgz6qHEHKQOG+dKa96SJTZiGJiyUK/t8KwUSoGIG11dNiZPxzPzKOmxXX0TPjnx962v1uZS6LSdPaKMaiVjYfiY5dI7dpEGXv1oHOZ7a/sk+HY6XLa7Sit6uc1TG3trrr2zbGPF7f/P+ZX4LIOaX+AdiXOgseAV3c2V8S+g6vnEXPydwesb+f5Wdd/JljTr3bx4IiJGQOPtTJ75LKseF9Bc4cD14MlcYQ67ZS8j7li09HDJNEbP8Hvbshmrl/+ads6gJL9gq8ehkeZi0RnmP9BGEuEhAovle2/uu+ucIJktcsnQeVNAmDqItbaXm8RlHFpC4R+hjOHWov9OmNTTNdpKVUPdv+Uce0iYWrC69xTR0GTsdIx0ndC0OBIMGTugRAL9qHX/65GYZlT+Ij52QcMvaYnLS7fxSEfEjNj9UG7X0fzI5R5CB4K3fRfox3LiN25UTH3hES+HlY9xjJyqoV28FLdoJO+ww3NjS6azt8caAFdpPdAR5RpHOFfEfK2vL/+N3FnieNzF5nPr+Zerv8iRHYKAkBn/sWmYglBy4QiRvMO/S3bcDifeDfqgSEvOmNebEJyZomHxiTJbmUT67KuIt9txkZC+25iBybusB2xnDd3A5qrDesClVpqKdBhta//h2tDTvvfA2OXnPSF0JcIyKWslSvz6O3ZrE+PAjArOFHkYGUmlyJn3DzsrqoHE5oRfun9AaOrtHRxhMQZQKL4PSKvn3mHEQ5NKXAq1IVWlTBmJivRtrTtkAxfizSoHwjFpt8jz7B/NtP5yupHIVKu9O+HgCAONknXonYhJmtoeREdaz6APYtiwPbH6Cb0QWLl/SREyUloVMuOKu9wxc0L85w+7kGFGkdfT2RAUD5bdCLta+0nG2gDVtZM8g/fZjN663AjTNvHjMMjo6xfoOJkujIT/oBWidKCMdrHjExAAA="};
const AHAKO_COMMON_AVATAR_OPTIONS=[["","なし"],["m01","人物 男性 1"],["m02","人物 男性 2"],["m03","人物 男性 3"],["m04","人物 男性 4"],["m05","人物 男性 5"],["m06","人物 男性 6"],["f01","人物 女性 1"],["f02","人物 女性 2"],["f03","人物 女性 3"],["f04","人物 女性 4"],["f05","人物 女性 5"],["f06","人物 女性 6"],["a01","動物 1"],["a02","動物 2"],["a03","動物 3"],["a04","動物 4"],["a05","動物 5"],["a06","動物 6"],["o01","風景・モノ 1"],["o02","風景・モノ 2"],["o03","風景・モノ 3"],["o04","風景・モノ 4"],["o05","風景・モノ 5"],["o06","風景・モノ 6"]];
function ahakoAvatarSrc(id){return AHAKO_COMMON_AVATARS[String(id||'')]||'';}
(function (global) {
  'use strict';

  const DEFAULTS = Object.freeze({
    autoDelay: 2600,
    transitionMs: 420,
    maxStackVisible: 8,
    focusYMobile: 0.46,
    focusYDesktop: 0.48,
    baseGap: 34,
    dialogueGap: 56,
    largeGap: 48,
    soundGap: 60,
    whitespaceBreath: 9,
    startAt: 0,
    showHeader: true,
    showFooter: true,
    allowPrevious: true,
    keyboard: true,
    swipe: true,
    swipeThreshold: 44,
    endOnNextAction: true,
    uiLanguage: 'ja',
    historyAllScenes: false
  });

  const THEMES = new Set(['light', 'dark', 'cinema']);
  const TYPES = new Set(['text', 'dialogue', 'sound']);
  const SILENT_AUDIO_DATA_URI = 'data:audio/wav;base64,UklGRqQCAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YYACAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function asNumber(value, fallback) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }

  function emit(host, name, detail) {
    host.dispatchEvent(new CustomEvent(name, { detail }));
  }

  // Chat bubbles already communicate "this is speech", so an outer Japanese
  // quotation pair is redundant. Keep the authored text untouched in .scene
  // and remove only a matching pair that wraps the ENTIRE displayed message.
  //
  // 「もしもし」        -> もしもし
  // 『聞こえる？』      -> 聞こえる？
  // 彼は「知らない」と言った。 -> unchanged
  function chatDisplayText(value) {
    const source = String(value ?? '');
    const match = source.match(/^(\s*)([「『])([\s\S]*)([」』])(\s*)$/);
    if (!match) return source;

    const open = match[2];
    const close = match[4];
    const matchingPair =
      (open === '「' && close === '」') ||
      (open === '『' && close === '』');

    if (!matchingPair) return source;
    return `${match[1]}${match[3]}${match[5]}`;
  }

  function assertSceneDocument(doc) {
    if (!doc || typeof doc !== 'object') throw new TypeError('Scene document must be an object.');
    if (doc.format !== 'scene-format') throw new Error('Unsupported document: format must be "scene-format".');
    if (doc.version !== '1.0') throw new Error(`Unsupported Scene Format version: ${doc.version ?? '(missing)'}`);
    if (!THEMES.has(doc.theme)) throw new Error(`Unsupported theme: ${doc.theme}`);
    if (!Array.isArray(doc.scenes) || doc.scenes.length === 0) throw new Error('Scene document must contain at least one scene.');

    const ids = new Set();
    doc.scenes.forEach((scene, index) => {
      if (!scene || typeof scene !== 'object') throw new Error(`Scene ${index + 1} must be an object.`);
      if (!scene.id || typeof scene.id !== 'string') throw new Error(`Scene ${index + 1} is missing a stable id.`);
      if (ids.has(scene.id)) throw new Error(`Duplicate scene id: ${scene.id}`);
      ids.add(scene.id);
      if (!TYPES.has(scene.type)) throw new Error(`Unsupported scene type at ${scene.id}: ${scene.type}`);
      if ((scene.type === 'text' || scene.type === 'dialogue') && typeof scene.text !== 'string') {
        throw new Error(`Scene ${scene.id} requires text.`);
      }
    });
    return doc;
  }

  class ScenePlayerCore {
    constructor(host, options = {}) {
      if (typeof host === 'string') host = document.querySelector(host);
      if (!(host instanceof HTMLElement)) throw new TypeError('ScenePlayerCore requires a host HTMLElement.');

      this.host = host;
      this.options = { ...DEFAULTS, ...options };
      this.document = null;
      this.index = -1;
      this.auto = false;
      this.ended = false;
      this.autoTimer = null;
      this.playbackTimelineStartedAt = 0;
      this.touchStartY = null;
      this.touchStartX = null;
      this.suppressNextClick = false;
      this.maxVisitedIndex = -1;
      this.historyOpen = false;
      this.historyScrollRaf = 0;
      this.historyMetrics = null;
      this.historyDepthItems = new Set();
      this.destroyed = false;
      this._bound = [];
      this.presentationTimers = [];
      // Chat read receipts use their own clock so they survive Scene advances.
      this.chatReadStartedAt = new Map();
      this.chatReadTimers = new Map();
      this.messageStateStartedAt = new Map();
      this.messageStateTimers = new Map();
      // Some legacy/imported Scenes do not have scene.id.  Read-receipt timing
      // must still be keyed per Scene; otherwise every id-less chat shares the
      // empty-string key and the delayed receipt only appears after navigation.
      this.chatReadSceneKeys = new WeakMap();
      this.chatReadSceneKeySeq = 0;
      this.layoutTimers = [];
      this.typingState = null;
      this.backgroundState = null;
      // Prefix cache for inherited background state. Without this, every Scene
      // advance rescans Scene 1..N, which becomes O(n²) over a long work.
      this._backgroundStateCache = [];
      this._backgroundStateCacheDocument = null;
      this.backgroundLayerIndex = 0;
      this.backgroundTimers = [];
      this.backgroundMotionEpoch = 0;
      this.audioUnlocked = false;
      // AudioContext unlock and story playback are separate states.
      // A restarted story must wait for the reader's next stage gesture even
      // when the AudioContext itself is already unlocked.
      this.audioPlaybackArmed = false;
      this.audioPending = [];
      // Ending one-shot is started from the final trusted pointer/touch gesture
      // on iOS. Keep a per-reading guard so finish() cannot fire it twice.
      this._endingAudioStarted = false;
      this.audioContext = null;
      this.audioGainNodes = new Map();
      this.audioSourceNodes = new Map();
      this.audioTimers = [];
      this._finishedBgmCues = new WeakSet();
      this.audioFadeFrames = new Map();
      this.audioState = { bgm: null, ambient: null };
      this.audioEls = {
        bgm: this._createAudioElement('bgm'),
        ambient: this._createAudioElement('ambient')
      };
      // Dedicated preloaded ending SE. It is played directly from the final
      // physical press on iPhone instead of relying on a later synthetic click.
      this.endingAudio = this._createAudioElement('ending');
      this.oneshots = new Set();
      // iOS/WebKit can reject media started later by AUTO timers even after the
      // reader unlocked audio earlier. Keep a small bank of reusable one-shot
      // elements and pre-authorize them from a trusted gesture. Reusing an
      // already-authorized media element lets future Scene SE / ending SE start
      // without requiring another tap.
      this.oneshotPool = Array.from({ length: 8 }, (_, i) => {
        const audio = this._createAudioElement(`oneshot-${i + 1}`);
        audio.__spInUse = false;
        audio.__spPriming = false;
        return audio;
      });
      this.muted = false;
      this._audioRenderMode = 'restore';

      // iOS V2.15: keep every real media source alive from the trusted START
      // gesture. Later Scene/AUTO transitions only seek/unmute an already-playing
      // HTMLMediaElement; they never ask Safari to authorize a new play().
      this._iosStableMediaBank = this._isIOSWebKit();
      this._iosAudioBank = new Map();
      this._iosBankPrimed = false;
      this._iosPersistentEntry = { bgm: null, ambient: null };
      // V2.13 AudioBuffer transport is intentionally disabled on iOS. Device
      // traces showed BufferSource.start() succeeding while hardware output stayed
      // silent, whereas native HTMLMediaElement output was audible.
      this._iosBufferAudio = false;
      this._bufferAudioCache = new Map();
      this._bufferAudioPromises = new Map();
      this._bufferPersistent = { bgm: null, ambient: null };
      this._bufferOneShots = new Set();

      // AUDIO DIAGNOSTIC D1 — temporary device trace for the iOS orchestra.
      // Records the exact media state before/after each cue so normal reading,
      // AUTO and rapid tapping can be compared without changing playback logic.
      this._audioDiagEnabled = false;
      this._audioDiagRows = [];
      this._audioDiagStartedAt = performance.now();

      this._buildShell();
      this._initAudioDiagnosticOverlay();
      this._bindControls();
      this._bindLandscapeImmersion();
    }

    _buildShell() {
      this.host.classList.add('sp-core');
      this.host.innerHTML = `
        <div class="sp-background" aria-hidden="true">
          <div class="sp-bg-layer sp-bg-a"></div>
          <div class="sp-bg-layer sp-bg-b"></div>
        </div>
        <div class="sp-bg-textures" aria-hidden="true"></div>
        <div class="sp-bg-flash" aria-hidden="true"></div>
        <div class="sp-veil" aria-hidden="true"></div>
        <section class="sp-cover" hidden>
          <div class="sp-cover-bg" aria-hidden="true"></div>
          <div class="sp-cover-dim" aria-hidden="true"></div>
          <div class="sp-cover-copy">
            <div class="sp-cover-work-block">
              <img class="sp-cover-logo" alt="" hidden>
              <strong class="sp-cover-title"></strong>
              <span class="sp-cover-subtitle"></span>
              <small class="sp-cover-author"></small>
            </div>
            <div class="sp-cover-episode-block">
              <span class="sp-cover-episode"></span>
              <strong class="sp-cover-episode-title"></strong>
            </div>
          </div>
          <button class="sp-cover-start" type="button">はじめる</button>
        </section>
        <button class="sp-immersive-toggle" type="button" aria-label="操作を表示" aria-expanded="false">⋯</button>
        <header class="sp-header">
          <button class="sp-button sp-prev" type="button" aria-label="Previous scene">‹</button>
          <div class="sp-meta">
            <span class="sp-author"></span>
            <strong class="sp-title"></strong>
          </div>
          <button class="sp-button sp-restart" type="button" aria-label="Restart">↺</button>
        </header>
        <main class="sp-stage" tabindex="0" aria-live="polite">
          <div class="sp-scenes"></div>
          <button class="sp-pano-view-lock" type="button" aria-label="360°視点を固定" aria-pressed="false" hidden>◎</button>
          <button class="sp-tap-hint" type="button" aria-label="Next scene">TAP</button>
        </main>
        <section class="sp-history" hidden aria-label="Past scenes">
          <div class="sp-history-top">
            <span class="sp-history-kicker">PAST</span>
            <span class="sp-history-help">過去Sceneをスクロール</span>
            <button class="sp-history-close" type="button" aria-label="Close history">×</button>
          </div>
          <div class="sp-history-scroll">
            <div class="sp-history-list"></div>
          </div>
        </section>
        <footer class="sp-footer">
          <div class="sp-progress-label"><span class="sp-progress-current">0</span><span> / </span><span class="sp-progress-total">0</span></div>
          <div class="sp-progress-track" aria-hidden="true"><div class="sp-progress-bar"></div></div>
          <button class="sp-auto" type="button" aria-pressed="false">AUTO</button>
        </footer>
        <section class="sp-ending" hidden>
          <div class="sp-ending-copy">
            <span class="sp-ending-kicker">END</span>
            <strong class="sp-ending-title">読了</strong>
            <p class="sp-ending-text"></p>
          </div>
          <div class="sp-ending-three">
            <button class="sp-ending-slot sp-ending-left" type="button" hidden><small></small><strong></strong></button>
            <button class="sp-ending-slot sp-ending-cover" type="button"><small>COVER</small><strong>表紙に戻る</strong></button>
            <button class="sp-ending-slot sp-ending-right" type="button" hidden><small></small><strong></strong></button>
          </div>
        </section>
      `;

      const q = (s) => this.host.querySelector(s);
      this.els = {
        cover: q('.sp-cover'),
        coverBg: q('.sp-cover-bg'),
        coverAuthor: q('.sp-cover-author'),
        coverLogo: q('.sp-cover-logo'),
        coverEpisode: q('.sp-cover-episode'),
        coverEpisodeTitle: q('.sp-cover-episode-title'),
        coverTitle: q('.sp-cover-title'),
        coverSubtitle: q('.sp-cover-subtitle'),
        coverStart: q('.sp-cover-start'),
        background: q('.sp-background'),
        bgA: q('.sp-bg-a'),
        bgB: q('.sp-bg-b'),
        bgTextures: q('.sp-bg-textures'),
        bgFlash: q('.sp-bg-flash'),
        veil: q('.sp-veil'),
        header: q('.sp-header'),
        footer: q('.sp-footer'),
        stage: q('.sp-stage'),
        scenes: q('.sp-scenes'),
        panoViewLock: q('.sp-pano-view-lock'),
        history: q('.sp-history'),
        historyScroll: q('.sp-history-scroll'),
        historyList: q('.sp-history-list'),
        historyClose: q('.sp-history-close'),
        title: q('.sp-title'),
        author: q('.sp-author'),
        prev: q('.sp-prev'),
        restart: q('.sp-restart'),
        auto: q('.sp-auto'),
        current: q('.sp-progress-current'),
        total: q('.sp-progress-total'),
        bar: q('.sp-progress-bar'),
        ending: q('.sp-ending'),
        endingTitle: q('.sp-ending-title'),
        endingCover: q('.sp-ending-cover'),
        endingLeft: q('.sp-ending-left'),
        endingRight: q('.sp-ending-right'),
        endingText: q('.sp-ending-text'),
        historyHelp: q('.sp-history-help'),
        historyClose: q('.sp-history-close'),
        tapHint: q('.sp-tap-hint')
      };

      this.host.classList.toggle('sp-no-header', !this.options.showHeader);
      this.host.classList.toggle('sp-no-footer', !this.options.showFooter);
      this.els.prev.hidden = !this.options.allowPrevious;
      this.setUILanguage(this.options.uiLanguage || 'ja');
    }

    _uiText(key) {
      const I = global.SceneStudioI18n;
      if (I && typeof I.t === 'function' && I.getLocale?.() === this.uiLanguage) return I.t(key);
      const fallback = {
        ja:{
          'player.previous':'過去Scene','player.restart':'最初から','player.history':'過去Sceneをスクロール','player.history.close':'履歴を閉じる',
          'player.ending.title':'読了','player.ending.text':'最後まで読みました。','player.ending.restart':'もう一度読む','player.ending.cover':'表紙に戻る'
        },
        en:{
          'player.previous':'Past Scenes','player.restart':'Restart','player.history':'Scroll past Scenes','player.history.close':'Close history',
          'player.ending.title':'Finished','player.ending.text':'You reached the end.','player.ending.restart':'Read again','player.ending.cover':'Back to cover'
        }
      };
      return fallback[this.uiLanguage]?.[key] || fallback.ja[key] || key;
    }

    setUILanguage(language='ja') {
      this.uiLanguage = language === 'en' ? 'en' : 'ja';
      if (!this.els) return this.uiLanguage;
      this.els.prev.setAttribute('aria-label', this._uiText('player.previous'));
      this.els.restart.setAttribute('aria-label', this._uiText('player.restart'));
      this.els.historyHelp.textContent = this._uiText('player.history');
      this.els.historyClose.setAttribute('aria-label', this._uiText('player.history.close'));
      this.els.endingText.textContent = this._uiText('player.ending.text');
      if(this.els.endingCover){
        const coverLabel = this.uiLanguage==='en' ? 'Back to cover' : '表紙に戻る';
        this.els.endingCover.innerHTML = `<small>COVER</small><strong>${coverLabel}</strong>`;
      }
      if(this.els.coverStart)this.els.coverStart.textContent = this.uiLanguage==='en' ? 'Start' : 'はじめる';
      if (!this.document) this.els.endingTitle.textContent = this._uiText('player.ending.title');
      return this.uiLanguage;
    }

    _on(el, event, fn, options) {
      el.addEventListener(event, fn, options);
      this._bound.push([el, event, fn, options]);
    }


    _bindLandscapeImmersion() {
      if(typeof global.matchMedia!=='function')return;
      const mq=global.matchMedia('(orientation: landscape) and (max-height: 600px) and (any-pointer: coarse)');
      const button=this.host.querySelector('.sp-immersive-toggle');
      const updateLabel=()=>{const shown=this.host.classList.contains('sp-immersive-controls'),en=this.uiLanguage==='en';button.setAttribute('aria-expanded',String(shown));button.setAttribute('aria-label',shown?(en?'Hide controls':'操作を隠す'):(en?'Show controls':'操作を表示'));button.textContent=shown?'×':'⋯';};
      const reflow=()=>{
        if(this.destroyed||!this.document||!this.els.stage?.clientHeight)return;
        const nodes=Array.from(this.els.scenes.children);
        const scenes=this.document.scenes;
        const entries=nodes.map(node=>{
          const index=scenes.findIndex(scene=>scene.id===node.dataset.sceneId);
          return {scene:scenes[index],index};
        });
        if(!nodes.length||entries.some(e=>!e.scene))return;
        nodes.forEach(node=>node.querySelectorAll('.sp-text[data-writing-mode="vertical-rl"],.sp-subtext[data-writing-mode="vertical-rl"]').forEach(text=>this._syncVerticalTextHeight(text)));
        if(this.host.dataset.display==='overlay'&&!entries.some(entry=>this._simultaneousBounds(entry.index).id)){
          this._positionOverlayNodes(nodes,entries);
        }else this._positionSceneNodes(nodes,entries,0);
        // Existing viewers/rolls keep their timeline; no Scene/audio replay on rotation.
        this.els.scenes.querySelectorAll('.sp-credits-viewport').forEach(v=>v.dispatchEvent(new Event('sceneplayer:reflow')));
      };
      const scheduleReflow=()=>{if(this._immersiveRaf)cancelAnimationFrame(this._immersiveRaf);this._immersiveRaf=requestAnimationFrame(()=>{this._immersiveRaf=0;reflow();});};
      const orientationChanged=()=>{this.host.classList.toggle('sp-immersive',mq.matches);this.host.classList.remove('sp-immersive-controls');updateLabel();scheduleReflow();};
      this._on(mq,'change',orientationChanged);
      this._on(global,'resize',scheduleReflow,{passive:true});
      if(global.visualViewport)this._on(global.visualViewport,'resize',scheduleReflow,{passive:true});
      this._on(button,'click',e=>{e.preventDefault();e.stopPropagation();this.host.classList.toggle('sp-immersive-controls');updateLabel();});
      orientationChanged();
    }

    _bindControls() {
      // iOS/WebKit: the reading gesture unlocks Web Audio and arms playback.
      const pressPaper = () => {
        this.host.classList.remove('sp-paper-press');
        // Force a restart even on rapid taps.
        void this.host.offsetWidth;
        this.host.classList.add('sp-paper-press');
        this._layoutTimeout(() => this.host.classList.remove('sp-paper-press'), 115);
      };
      const armFromStageGesture = (e) => {
        pressPaper();
        this.unlockAudio(true);

        // V2.19 iPhone ending SE: Scene SE is proven reliable when its already-
        // running bank entry is opened directly from the physical pointerdown.
        // Do the same for the final SE BEFORE click -> finish() performs any
        // session/ending bookkeeping. finish() sees _endingAudioStarted and will
        // not fire it twice. Ignore controls/images so merely pressing UI on the
        // last Scene cannot trigger the ending sound.
        const target = e?.target;
        const isControl = target?.closest?.('button, a, .sp-scene-image.is-zoomable, .sp-scene-image.is-view-rec');
        const isEditableText = this.host.classList.contains('live-edit-enabled')
          && target?.closest?.('.sp-scene.is-active .sp-text, .sp-scene.is-active .sp-subtext');
        const atLastScene = !!this.document && !this.ended
          && this.index >= Math.max(0, (this.document.scenes?.length || 1) - 1);
        if (this._iosStableMediaBank && atLastScene && !isControl && !isEditableText
          && !this.host.classList.contains('live-edit-enabled')) this._playEndingAudio();
      };
      if ('PointerEvent' in global) this._on(this.els.stage, 'pointerdown', armFromStageGesture, { passive: true });
      else this._on(this.els.stage, 'touchstart', armFromStageGesture, { passive: true });

      // Header back arrow returns to the cover. History remains available by downward gesture.
      this._on(this.els.prev, 'click', (e) => {
        e.stopPropagation();
        this.showCover({restart:true});
      });
      this._on(this.els.restart, 'click', (e) => { e.stopPropagation(); this.restart(); });
      if(this.els.coverStart)this._on(this.els.coverStart,'click',(e)=>{e.stopPropagation();this._beginFromCover(e);});
      this._on(this.els.cover,'click',(e)=>{
        if(this.els.cover.hidden||this.host.classList.contains('live-edit-enabled'))return;
        if(e.target.closest('button,a,input,select,textarea,[contenteditable],.sp-page-ring'))return;
        e.stopPropagation();this._beginFromCover(e);
      });

      if(this.els.endingCover)this._on(this.els.endingCover,'click',()=>this.showCover({restart:true}));
      this._on(this.els.auto, 'click', (e) => {
        e.stopPropagation();
        this.unlockAudio(true);
        // startAuto() owns the exact audio start/prime ordering.
        this.toggleAuto();
      });

      if(this.els.panoViewLock)this._on(this.els.panoViewLock,'click',(e)=>{
        e.preventDefault();e.stopPropagation();e.stopImmediatePropagation?.();
        if(!this._isSpatialBackground())return;
        this._set360ViewLocked(!this._panoViewLocked);
      });
      this._on(this.els.historyClose, 'click', (e) => {
        e.stopPropagation();
        this.closeHistory();
      });
      this._on(this.els.historyList, 'click', (e) => {
        const item = e.target.closest('.sp-history-item');
        if (!item) return;
        const nextIndex = Number(item.dataset.index);
        if (!Number.isInteger(nextIndex)) return;
        this.closeHistory({ keepVisualState: true });
        this.goToVisited(nextIndex);
        this.els.stage.focus({ preventScroll: true });
        // The swipe that opened History arms suppressNextClick so its synthetic
        // click cannot advance a Scene. Once the author explicitly selects a
        // History Scene, that protection is stale; clear it so the very next tap
        // advances normally.
        this.suppressNextClick = false;
      });
      this._on(this.els.historyScroll, 'scroll', () => this._scheduleHistoryDepth(), { passive: true });
      this._on(window, 'resize', () => {
        if (!this.historyOpen) return;
        this.historyMetrics = null;
        requestAnimationFrame(() => {
          if (this._historyAutoCenter) this._centerHistoryOnCurrent();
          this._scheduleHistoryDepth();
        });
      });
      for (const event of ['touchstart', 'pointerdown', 'wheel']) {
        this._on(this.els.historyScroll, event, () => { this._historyAutoCenter = false; }, { passive: true });
      }
      this._on(this.els.historyScroll, 'wheel', (e) => {
        if (!this._historyHorizontal || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? this.els.historyScroll.clientWidth : 1;
        this.els.historyScroll.scrollLeft += e.deltaY * unit;
      }, { passive: false });
      let historyDrag = null;
      this._on(this.els.historyScroll, 'pointerdown', (e) => {
        this._historyDragged = false;
        if (!this._historyHorizontal || e.pointerType !== 'mouse' || e.button !== 0
            || e.target.closest('a, input, textarea, select')) return;
        historyDrag = { x: e.clientX, scroll: this.els.historyScroll.scrollLeft };
      });
      this._on(this.els.historyScroll, 'pointermove', (e) => {
        if (!historyDrag || !(e.buttons & 1)) { historyDrag = null; return; }
        const scroll = this.els.historyScroll;
        const scale = scroll.getBoundingClientRect().width / scroll.offsetWidth || 1;
        const distance = (e.clientX - historyDrag.x) / scale;
        if (Math.abs(distance) < 6 && !this._historyDragged) return;
        this._historyDragged = true;
        scroll.setPointerCapture?.(e.pointerId);
        e.preventDefault();
        scroll.scrollLeft = historyDrag.scroll - distance;
      });
      for (const event of ['pointerup', 'pointercancel']) {
        this._on(this.els.historyScroll, event, () => { historyDrag = null; });
      }
      this._on(this.els.historyScroll, 'click', (e) => {
        if (!this._historyDragged) return;
        this._historyDragged = false;
        e.preventDefault();
        e.stopPropagation();
      }, true);

      // V135 — TAP itself is the highest-priority Scene-advance control.
      // Its visible design stays unchanged; CSS expands only its invisible hit area.
      const isTapAdvanceSafeZone = (e) => !!e?.target?.closest?.('.sp-tap-hint');
      this._on(this.els.tapHint, 'click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (this.historyOpen || this.ended) return;
        this.unlockAudio(true);
        if(!this.typingState)emit(this.host,'sceneplayer:advanceintent',{index:this.index,scene:this.currentScene,at:performance.now()});
        this.next();
      });

      // V129 — Public Player can place visual/tap layers above the foreground image.
      // On iPhone Safari that means event.target is not always the .sp-scene-image
      // even though the user's finger is physically inside the image. Studio does
      // not have that shell-layer mismatch. Route the tap geometrically in capture
      // phase so VIEW POINT owns the gesture before generic Scene advance can run.
      this._on(this.els.stage, 'click', (e) => {
        if (this.historyOpen || e.defaultPrevented) return;
        if(e.target.closest?.('.sp-page-ring, .sp-rich-link-card'))return;
        // TAP safe zone always belongs to generic Scene advance, never image open.
        if (isTapAdvanceSafeZone(e)) return;
        const currentScene = this.document?.scenes?.[this.index];
        const sceneImage = currentScene?.presentation?.image;
        const pages = Array.isArray(sceneImage?.pages)
          ? sceneImage.pages.filter(page => page && typeof page.src === 'string' && page.src)
          : [];
        // Bundles may store the first page only in pages[0], with no legacy src
        // on the parent image. Resolve the same first page as _appendSceneImage.
        const firstImage = pages[0] || sceneImage;
        const hasViewPoints = pages.some(page => (page.viewPoints?.points || page.viewRec?.points || []).length) || (sceneImage?.viewPoints?.points || sceneImage?.viewRec?.points || []).length > 0;
        const action = sceneImage?.tapAction || (hasViewPoints ? 'viewRec' : pages.length > 1 ? 'fullscreen' : sceneImage?.fullscreen === false ? 'none' : 'fullscreen');
        if (!firstImage?.src || action === 'none') return;

        const activeScene = this.els.stage.querySelector('.sp-scene.is-active');
        const imageTarget = activeScene?.querySelector('.sp-scene-image');
        if (!imageTarget) return;
        if(imageTarget.classList.contains('sp-page-ring'))return; // Ring controls own their pointer gestures.
        // The media is rotated independently of its layout wrapper. Hit-test its
        // painted bounds so taps near the visible corners still open the image.
        const rect = (imageTarget.querySelector('.sp-scene-image-media') || imageTarget).getBoundingClientRect();
        const x = Number(e.clientX);
        const y = Number(e.clientY);
        if (!Number.isFinite(x) || !Number.isFinite(y)
            || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) return;

        e.preventDefault();
        e.stopImmediatePropagation();
        // Reuse the wrapper's own handler to keep VIEW POINT and page bundles in sync.
        imageTarget._sceneImageOpen?.(e);
      }, true);

      this._on(this.els.stage, 'click', (e) => {
        // Studio direct-layout mode owns the whole gesture. A resize/rotate release
        // can synthesize a click after pointer capture; it must never mean Next Scene.
        if (this.host.classList.contains('sp-direct-layout-editing')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        if (e.target.closest('button, .sp-rich-link-card')) return;

        // V133 — even when a large image physically overlaps this area, tapping
        // around the visible TAP hint must fall through to this handler's next().
        const inTapAdvanceSafeZone = isTapAdvanceSafeZone(e);

        // V128 — match Studio's proven V96 image routing exactly.
        // Never depend on decoration classes (`is-view-rec` / `is-zoomable`):
        // the Scene document is the source of truth for the tap action.
        const imageTarget = e.target.closest('.sp-scene-image');
        if (imageTarget && !inTapAdvanceSafeZone) {
          const currentScene = this.document?.scenes?.[this.index];
          const sceneImage = currentScene?.presentation?.image;
          const action = sceneImage?.tapAction || (sceneImage?.fullscreen === false ? 'none' : 'fullscreen');
          if (action !== 'none') {
            e.preventDefault();
            e.stopPropagation();
            if (sceneImage?.src) {
              if (action === 'viewRec') {
                // VIEW POINT owns this tap even if its authored point data is
                // empty/malformed; it must never become a generic Scene advance.
                if ((sceneImage.viewPoints?.points||sceneImage.viewRec?.points)?.length > 0) this._openSceneImageViewRec(sceneImage, imageTarget);
                else this._openSceneImage(sceneImage.src, sceneImage.alt || '', {sourceEl:imageTarget});
              } else if (action === 'fullscreen') {
                this._openSceneImage(sceneImage.src, sceneImage.alt || '', {sourceEl:imageTarget});
              }
            }
            return;
          }
        }

        if (this.host.classList.contains('live-edit-enabled')
            && e.target.closest('.sp-scene.is-active .sp-text, .sp-scene.is-active .sp-subtext')) {
          return;
        }
        // AHAKO_360_PROTO_V1_3 — suppress only the synthetic click emitted
        // immediately after a panorama drag. A later intentional tap must advance
        // on the first tap instead of being consumed by a stale boolean flag.
        if (this._isSpatialBackground?.() && performance.now() < (this._panoSuppressClickUntil || 0)) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        if (this.suppressNextClick) {
          this.suppressNextClick = false;
          return;
        }
        // Keep the click itself as a second trusted audio-unlock point.
        // On iPhone, a one-shot started from pointerdown can reject asynchronously
        // (for example while the media element is still becoming ready). That
        // rejection is queued before the synthetic click; re-arming here lets the
        // same physical tap flush it instead of waiting for another user action.
        this.unlockAudio(true);
        if(!this.typingState)emit(this.host,'sceneplayer:advanceintent',{index:this.index,scene:this.currentScene,at:performance.now()});
        this.next();
      });

      if (this.options.keyboard) {
        // The cover's Start button becomes hidden after activation. On Safari,
        // keyboard focus can then fall off the stage, so listen at document
        // capture level while keeping input scoped to this visible Player.
        this._on(document, 'keydown', (e) => {
          if (this.destroyed || !this.document || this.ended || !this.els.cover?.hidden || this.historyOpen) return;
          if (!this.host.contains(e.target)) return;
          if (e.isComposing) return;
          if (e.target?.closest?.('button, a, input, textarea, select, [contenteditable="true"], .sp-image-viewer, .sp-scene-image-viewer, .sp-page-ring')) return;
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            e.stopPropagation();
            this.unlockAudio(true);
            if(!this.typingState)emit(this.host,'sceneplayer:advanceintent',{index:this.index,scene:this.currentScene,at:performance.now()});
            this.next();
          } else if (this.options.allowPrevious && (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'Backspace')) {
            e.preventDefault();
            e.stopPropagation();
            this.openHistory();
          }
        }, true);
      }

      // Desktop/trackpad: scrolling upward opens History. Downward scrolling keeps
      // the future discrete, so it never reveals an unread Scene.
      this._on(this.els.stage, 'wheel', (e) => {
        if (!this.options.allowPrevious || this.historyOpen) return;
        const vertical = this.currentScene?.presentation?.text?.writingMode === 'vertical-rl'
          && !this._hasCredits(this.currentScene?.presentation);
        if (e.deltaY < -8 || (vertical && e.deltaX > 8)) {
          e.preventDefault();
          this.openHistory({ wheelDelta: vertical && e.deltaX > 8 ? e.deltaX : e.deltaY });
        }
      }, { passive: false });

      if (this.options.swipe) {
        this._on(this.els.stage, 'touchstart', (e) => {
          if (this._isSpatialBackground?.()) { this.touchStartY=null; this.touchStartX=null; return; }
          const t = e.changedTouches[0];
          this.touchStartY = t.clientY;
          this.touchStartX = t.clientX;
        }, { passive: true });

        this._on(this.els.stage, 'touchmove', (e) => {
          if (this._isSpatialBackground?.()) { if(e.cancelable)e.preventDefault(); return; }
          // Keep the page itself fixed. History has its own native momentum scroller.
          if (e.cancelable) e.preventDefault();
        }, { passive: false });

        this._on(this.els.stage, 'touchend', (e) => {
          if (this._isSpatialBackground?.()) { this.touchStartY=null; this.touchStartX=null; return; }
          if (this.touchStartY == null || this.touchStartX == null) return;
          const t = e.changedTouches[0];
          const dy = t.clientY - this.touchStartY;
          const dx = t.clientX - this.touchStartX;
          this.touchStartY = null;
          this.touchStartX = null;

          if (Math.max(Math.abs(dx), Math.abs(dy)) < this.options.swipeThreshold) return;
          this.suppressNextClick = true;

          // Pulling down/right enters History Scroll. Pushing up/left still advances
          // only one unread Scene at a time.
          if (Math.abs(dy) >= Math.abs(dx)) {
            if (dy > 0 && this.options.allowPrevious) this.openHistory({ dragDistance: dy });
            else if (dy < 0) { if(!this.typingState)emit(this.host,'sceneplayer:advanceintent',{index:this.index,scene:this.currentScene,at:performance.now()}); this.next(); }
          } else {
            const vertical = this.currentScene?.presentation?.text?.writingMode === 'vertical-rl'
              && !this._hasCredits(this.currentScene?.presentation);
            if ((vertical ? dx < 0 : dx > 0) && this.options.allowPrevious) this.openHistory({ dragDistance: dx });
            else { if(!this.typingState)emit(this.host,'sceneplayer:advanceintent',{index:this.index,scene:this.currentScene,at:performance.now()}); this.next(); }
          }
        }, { passive: true });
      }
    }

    _isExternalHttpAudio(src) {
      return /^https?:\/\//i.test(String(src || '').trim());
    }

    _isCorsWebAudioAsset(src) {
      const value = String(src || '').trim();
      if (!value) return false;
      try {
        const url = new URL(value, global.location?.href || undefined);
        // iOS Safari does not reliably honor script-written HTMLMediaElement.volume.
        // Persistent BGM/Ambient therefore needs a GainNode whenever the source is
        // safe to feed into Web Audio. This includes packaged .scene assets, which
        // Local Player/Studio rewrite to blob: URLs, and ordinary same-origin media.
        // Previously only the public R2 /asset/ URL was accepted here, so iPhone
        // package playback silently fell back to native element.volume and every
        // authored fade/volume change became effectively a hard full-volume change.
        if (url.protocol === 'blob:' || url.protocol === 'data:') return true;
        if (global.location?.origin && url.origin === global.location.origin) return true;
        return url.hostname === 'scene-studio-api.a-hako.workers.dev'
          && url.pathname.startsWith('/asset/');
      } catch (_) {
        return false;
      }
    }

    _prepareAudioTransport(audio, src) {
      if (!audio) return;
      const externalHttp = this._isExternalHttpAudio(src);
      const corsWebAudioAsset = this._isCorsWebAudioAsset(src);

      // Arbitrary absolute HTTP(S) audio stays on the native media path because
      // cross-origin MediaElementSource may be silenced without CORS. Assets
      // hosted by Scene Studio are served with permissive CORS, so use Web Audio
      // for them. This is especially important on iOS: native media playback does
      // not provide reliable script-controlled volume/fades, while GainNode does.
      audio.__spNativeOnly = externalHttp && !corsWebAudioAsset;
      audio.__spTransportSrc = src || '';
      if (corsWebAudioAsset) {
        try { audio.crossOrigin = 'anonymous'; } catch (_) {}
      } else if (audio.__spNativeOnly) {
        try { audio.crossOrigin = null; } catch (_) {}
      }
      emit(this.host, 'sceneplayer:audiotransport', {
        src: src || '',
        transport: audio.__spNativeOnly ? 'native-media' : 'web-audio',
        corsWebAudioAsset
      });
    }

    _isIOSWebKit() {
      try {
        const ua = navigator.userAgent || '';
        const platform = navigator.platform || '';
        const touchMac = platform === 'MacIntel' && navigator.maxTouchPoints > 1;
        return /iP(hone|ad|od)/.test(ua) || touchMac;
      } catch (_) { return false; }
    }

    _allDocumentAudioSources() {
      const out = new Set();
      const push = (commands) => {
        if (!Array.isArray(commands)) return;
        commands.forEach((c) => {
          if (!c?.src) return;
          const action = c.action || 'play';
          if (action === 'play' || action === 'start') out.add(String(c.src));
        });
      };
      (this.document?.scenes || []).forEach((scene) => {push(scene?.audio);for(const a of scene?.presentation?.additionalImages||[])if(a?.se?.src)out.add(String(a.se.src));});
      push(this.document?.ending?.audio);
      return Array.from(out);
    }

    _resolveCoreAudioSrc(src) {
      let value = String(src || '').trim();
      if (!value) return value;
      if (/^[A-Za-z0-9_-]{20,}$/.test(value) && !value.includes('.') && !value.includes('/')) {
        value = `https://scene-studio-api.a-hako.workers.dev/asset/${encodeURIComponent(value)}`;
      }
      return value;
    }

    static prepareCoverSE(scene) {
      if (!this.prototype._isIOSWebKit()) return;
      const cue = scene?.audio?.find(c => c.channel === 'oneshot' && c.src && ['play', 'start'].includes(c.action));
      const src = this.prototype._resolveCoreAudioSrc(cue?.src);
      if (this._coverSE?.src === src) return;
      if (this._coverSE) {
        const old = this._coverSE.audio;
        this._coverSE = null;
        old.removeAttribute('src');
        old.load();
      }
      if (!src) return;
      const audio = new Audio();
      audio.muted = true;
      audio.playsInline = true;
      audio.preload = 'auto';
      if (this.prototype._isCorsWebAudioAsset(src)) audio.crossOrigin = 'anonymous';
      audio.src = src;
      audio.load();
      this._coverSE = { src, audio };
    }

    _collectIOSMediaBankSpecs() {
      const specs = new Map();
      if (!this.document) return specs;
      const add = (channel, src) => {
        const value = this._resolveCoreAudioSrc(src);
        if (!value || !(channel === 'bgm' || channel === 'ambient' || channel === 'oneshot')) return;
        const key = `${channel}:${value}`;
        if (!specs.has(key)) specs.set(key, { key, channel, src: value });
      };
      const scan = (commands) => {
        if (!Array.isArray(commands)) return;
        commands.forEach((command) => {
          if (!command?.src) return;
          const action = command.action || 'play';
          if (!(action === 'play' || action === 'start')) return;
          add(command.channel, command.src);
        });
      };
      (this.document.scenes || []).forEach((scene) => {scan(scene?.audio);for(const a of scene?.presentation?.additionalImages||[])if(a?.se?.src)add('oneshot',a.se.src);});
      // V2.18: Ending SE must use the SAME source-stable iOS one-shot bank as
      // Scene SE. Scene one-shots are now proven audible on iPhone, while the
      // old dedicated ending element could remain authorized yet still produce
      // silence at finish(). Resolve and prime the ending source with the rest
      // of the document so finish() only seeks/unmutes an already-running bank
      // element and never depends on a special late transport.
      scan(this.document?.ending?.audio);
      return specs;
    }

    _disposeIOSMediaBank() {
      if (!this._iosAudioBank) return;
      this._iosAudioBank.forEach((entry) => {
        if (!entry?.audio) return;
        this._clearIOSOneShotLifetime(entry);
        entry.__ahStopWatch?.();
        if (entry.timer) clearTimeout(entry.timer);
        entry.timer = null;
        entry.__spActivationToken = (entry.__spActivationToken || 0) + 1;
        entry.active = false;
        try { entry.audio.pause(); } catch (_) {}
        try { entry.sourceNode?.disconnect(); } catch (_) {}
        try { entry.gainNode?.disconnect(); } catch (_) {}
        entry.sourceNode = null; entry.gainNode = null; entry.useGain = false;
        try { entry.audio.removeAttribute('src'); entry.audio.load(); } catch (_) {}
      });
      this._iosAudioBank.clear();
      this._iosBankPrimed = false;
      this._iosPersistentEntry = { bgm: null, ambient: null };
    }

    _initAudioDiagnosticOverlay() {
      if (!this._audioDiagEnabled || !global.document) return;
      try {
        const old = document.querySelector('.sp-audio-diag-d1');
        if (old) old.remove();
        const box = document.createElement('div');
        box.className = 'sp-audio-diag-d1';
        box.style.cssText = 'position:fixed;left:6px;top:6px;z-index:2147483647;width:min(94vw,520px);max-height:38vh;overflow:auto;background:rgba(0,0,0,.88);color:#9cff9c;font:10px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;padding:7px 8px;border-radius:8px;white-space:pre-wrap;word-break:break-all;pointer-events:auto;box-shadow:0 2px 12px #0008';
        box.innerHTML = '<div style="display:flex;gap:6px;align-items:center;position:sticky;top:0;background:#000;padding-bottom:4px"><b style="flex:1;color:#fff">🎼 AUDIO DIAG D1</b><button data-copy style="font:inherit">COPY</button><button data-clear style="font:inherit">CLR</button></div><div data-lines>waiting…</div>';
        document.body.appendChild(box);
        this._audioDiagBox = box;
        box.querySelector('[data-copy]')?.addEventListener('click', async (e) => {
          e.stopPropagation();
          const text = this._audioDiagRows.join('\n');
          try { await navigator.clipboard.writeText(text); e.currentTarget.textContent='COPIED'; setTimeout(()=>e.currentTarget.textContent='COPY',900); } catch (_) {}
        });
        box.querySelector('[data-clear]')?.addEventListener('click', (e) => { e.stopPropagation(); this._audioDiagRows.length=0; this._audioDiagRender(); });
        this._audioDiagLog('INIT', null, {iosBank:this._iosStableMediaBank, ua:navigator.userAgent});
      } catch (_) {}
    }

    _audioDiagSnapshot(entry) {
      const a = entry?.audio;
      if (!a) return null;
      let gain = null;
      try { gain = entry.gainNode ? Number(entry.gainNode.gain.value.toFixed(3)) : null; } catch (_) {}
      return {
        ch: entry.channel, src: String(entry.src || '').split('/').pop().slice(-42),
        t: Number.isFinite(a.currentTime) ? Number(a.currentTime.toFixed(3)) : null,
        dur: Number.isFinite(a.duration) ? Number(a.duration.toFixed(3)) : null,
        paused:!!a.paused, muted:!!a.muted, seeking:!!a.seeking, ended:!!a.ended,
        rs:a.readyState, ns:a.networkState, vol:Number(a.volume), gain,
        active:!!entry.active, primed:!!entry.primed,
        ctx:this.audioContext?.state || null
      };
    }

    _audioDiagLog(tag, entry, extra = {}) {
      if (!this._audioDiagEnabled) return;
      try {
        const ms = Math.round(performance.now() - this._audioDiagStartedAt);
        const scene = Number.isFinite(this.index) ? this.index + 1 : '?';
        const snap = entry ? this._audioDiagSnapshot(entry) : null;
        const payload = snap ? {...snap, ...extra} : extra;
        const line = `${String(ms).padStart(6,' ')}ms S${scene} ${tag} ${JSON.stringify(payload)}`;
        this._audioDiagRows.push(line);
        if (this._audioDiagRows.length > 180) this._audioDiagRows.splice(0, this._audioDiagRows.length - 180);
        this._audioDiagRender();
      } catch (_) {}
    }

    _audioDiagRender() {
      const el = this._audioDiagBox?.querySelector?.('[data-lines]');
      if (!el) return;
      el.textContent = this._audioDiagRows.slice(-16).join('\n') || 'waiting…';
      try { this._audioDiagBox.scrollTop = this._audioDiagBox.scrollHeight; } catch (_) {}
    }

    _audioDiagBindEntry(entry) {
      if (!this._audioDiagEnabled) return;
      const a = entry?.audio;
      if (!a || a.__spDiagBound) return;
      a.__spDiagBound = true;
      ['play','playing','pause','waiting','stalled','suspend','seeking','seeked','canplay','canplaythrough','ended','error'].forEach((type) => {
        a.addEventListener(type, () => this._audioDiagLog(`EV:${type}`, entry));
      });
    }

    _ensureIOSBankGain(entry) {
      if (!entry?.audio) return null;
      if (!this._isCorsWebAudioAsset(entry.src)) return null;
      if (entry.gainNode) return entry.gainNode;
      const ctx = this._ensureAudioContext();
      if (!ctx) return null;
      try {
        const source = ctx.createMediaElementSource(entry.audio);
        const gain = ctx.createGain();
        gain.gain.value = 0;
        source.connect(gain);
        gain.connect(ctx.destination);
        entry.sourceNode = source;
        entry.gainNode = gain;
        entry.useGain = true;
        try { entry.audio.volume = 1; } catch (_) {}
        emit(this.host, 'sceneplayer:iosmediabankgainready', { channel:entry.channel, src:entry.src, contextState:ctx.state });
        return gain;
      } catch (error) {
        entry.useGain = false;
        emit(this.host, 'sceneplayer:iosmediabankgainerror', { channel:entry.channel, src:entry.src, error });
        return null;
      }
    }

    _prepareIOSMediaBank() {
      if (!this._iosStableMediaBank || !this.document) return false;
      this._disposeIOSMediaBank();
      const specs = this._collectIOSMediaBankSpecs();
      specs.forEach((spec) => {
        const warm = spec.channel === 'oneshot' && ScenePlayerCore._coverSE?.src === spec.src
          ? ScenePlayerCore._coverSE.audio : null;
        if (warm) ScenePlayerCore._coverSE = null;
        const audio = this._createAudioElement(`ios-bank-${spec.channel}-${this._iosAudioBank.size + 1}`, warm);
        // Bank-owned elements keep one source for their lifetime. Only the bank
        // attaches their gain, including for short SEs.
        audio.__spNativeOnly = true;
        audio.__spTransportSrc = spec.src;
        audio.__spLoadedSrc = spec.src;
        // Stable A-Hako BGM/Ambient may use a GainNode for real fades on iPhone,
        // where HTMLMediaElement.volume can be volume-locked. The source never
        // changes after this point, avoiding the old WebKit src-swap silence bug.
        if (this._isCorsWebAudioAsset(spec.src)) {
          try { audio.crossOrigin = 'anonymous'; } catch (_) {}
        } else if (!warm) {
          try { audio.crossOrigin = null; } catch (_) {}
        }
        try { audio.preload = 'auto'; audio.playsInline = true; audio.loop = false; } catch (_) {}
        // iPhone native media-bank invariant: never park an authorized element at
        // volume=0. WebKit can fail to recover that element later. Silence with
        // muted=true; GainNode (when available) remains responsible for fades.
        try { audio.muted = true; audio.volume = 1; } catch (_) {}
        if (!warm || audio.error) {
          audio.src = spec.src;
          try { audio.load(); } catch (_) {}
        }
        this._iosAudioBank.set(spec.key, {
          ...spec,
          audio,
          active: false,
          targetVolume: 1,
          timer: null,
          primed: false,
          sourceNode: null,
          gainNode: null,
          useGain: false
        });
        this._audioDiagBindEntry(this._iosAudioBank.get(spec.key));
      });
      this._iosAudioBank.forEach((entry) => this._ensureIOSBankGain(entry));
      emit(this.host, 'sceneplayer:iosmediabankready', { count: this._iosAudioBank.size });
      return true;
    }

    _primeIOSMediaBank() {
      if (!this._iosStableMediaBank || !this._iosAudioBank?.size) return Promise.resolve(false);
      // Audio Manager V1: preload only. Never call play() for future Scene audio.
      // The old "authorize every source at START" strategy was proven by iPhone
      // traces to collapse valid timelines into duration=0 / ended=true. A Scene
      // cue now owns the first real play() for its source.
      this._iosAudioBank.forEach((entry) => {
        const audio = entry?.audio;
        if (!audio || entry.active) return;
        try {
          audio.loop = false;
          audio.muted = true;
          audio.volume = 1;
          audio.preload = 'auto';
          if (audio.readyState === 0 && audio.networkState !== 2) audio.load();
        } catch (_) {}
        entry.primed = false;
        this._audioDiagLog('PRELOAD:READY', entry, {readyState:audio.readyState, duration:Number(audio.duration)});
      });
      // Keep AudioContext unlocked, but do not touch any media timeline here.
      const ctx = this.audioContext;
      if (ctx && ctx.state !== 'running') {
        this._primeAudioContext(ctx);
        try { ctx.resume()?.catch?.(()=>{}); } catch (_) {}
      }
      this._iosBankPrimed = false;
      return Promise.resolve(true);
    }

    _iosAudioSrcAliases(src) {
      const value = String(src || '').trim();
      const out = new Set();
      if (!value) return out;
      out.add(value);
      // Public Player normally hydrates bare R2 ids to /asset/<id>, but ending
      // audio can pass through a different shell/update path. Treat the raw id
      // and its public asset URL as the same source so the START-authorized bank
      // is always reused at finish().
      if (/^[A-Za-z0-9_-]{20,}$/.test(value) && !value.includes('.') && !value.includes('/')) {
        out.add(`https://scene-studio-api.a-hako.workers.dev/asset/${encodeURIComponent(value)}`);
      } else {
        try {
          const u = new URL(value, global.location?.href || undefined);
          const m = u.pathname.match(/\/asset\/([^/?#]+)$/);
          if (m?.[1]) out.add(decodeURIComponent(m[1]));
        } catch (_) {}
      }
      return out;
    }

    _iosBankEntry(channel, src) {
      if (!this._iosStableMediaBank) return null;
      const aliases = this._iosAudioSrcAliases(src);
      for (const alias of aliases) {
        const hit = this._iosAudioBank?.get(`${channel}:${alias}`);
        if (hit) return hit;
      }
      // Last-resort alias scan handles a bank built before/after public source
      // hydration without creating a new late-playing HTMLAudioElement.
      for (const entry of this._iosAudioBank?.values?.() || []) {
        if (entry?.channel !== channel) continue;
        const entryAliases = this._iosAudioSrcAliases(entry.src);
        for (const alias of aliases) if (entryAliases.has(alias)) return entry;
      }
      return null;
    }

    _setIOSBankEntryVolume(entry, target, duration = 0, done) {
      if (!entry?.audio) { if (done) done(); return; }
      const audio = entry.audio;
      const to = clamp(asNumber(target, entry.targetVolume ?? 1), 0, 1);
      entry.targetVolume = to;
      const ms = Math.max(0, asNumber(duration, 0));

      // iPhone media elements can be :volume-locked. For stable A-Hako
      // BGM/Ambient sources, route the already-authorized element through one
      // persistent GainNode. This restores authored 10s+ fades without changing
      // src or issuing a late play().
      const gain = entry.gainNode;
      const ctx = this.audioContext;
      if (gain && ctx) {
        const param = gain.gain;
        const now = ctx.currentTime;
        const from = clamp(Number.isFinite(param.value) ? param.value : 0, 0, 1);
        entry.__spGainFadeToken = (entry.__spGainFadeToken || 0) + 1;
        const token = entry.__spGainFadeToken;
        try {
          // iPhone Safari can expose AudioParam automation APIs yet still
          // collapse a STOP ramp to zero immediately. Cancel WebAudio
          // automation first, then drive the already-authorized GainNode from
          // requestAnimationFrame. This keeps Scene-authored fadeOut audible.
          param.cancelScheduledValues(now);
          param.setValueAtTime(from, now);
        } catch (_) { try { param.value = from; } catch (_) {} }
        if (!ms) {
          try { param.setValueAtTime(to, ctx.currentTime); } catch (_) { try { param.value = to; } catch (_) {} }
          if (done) done();
          return;
        }
        const started = performance.now();
        const stepGain = (stamp) => {
          if (entry.__spGainFadeToken !== token) return;
          const t = clamp((stamp - started) / ms, 0, 1);
          const value = from + (to - from) * t;
          try { param.setValueAtTime(value, ctx.currentTime); } catch (_) { try { param.value = value; } catch (_) {} }
          if (t < 1) requestAnimationFrame(stepGain);
          else if (done) done();
        };
        requestAnimationFrame(stepGain);
        return;
      }

      const from = clamp(asNumber(audio.volume, 0), 0, 1);
      if (!ms) {
        try { audio.volume = to; } catch (_) {}
        if (done) done();
        return;
      }
      const started = performance.now();
      const step = (now) => {
        const t = clamp((now - started) / ms, 0, 1);
        try { audio.volume = from + (to - from) * t; } catch (_) {}
        if (t < 1) requestAnimationFrame(step);
        else if (done) done();
      };
      requestAnimationFrame(step);
    }

    _silenceIOSBankEntry(entry, reset = false) {
      if (!entry?.audio) return;
      this._clearIOSOneShotLifetime(entry);
      if (entry.timer) { clearTimeout(entry.timer); entry.timer = null; }
      entry.__ahStopWatch?.();
      entry.__spActivationToken = (entry.__spActivationToken || 0) + 1;
      entry.active = false;
      if (entry.gainNode && this.audioContext) {
        try { entry.gainNode.gain.cancelScheduledValues(this.audioContext.currentTime); entry.gainNode.gain.setValueAtTime(0, this.audioContext.currentTime); } catch (_) { entry.gainNode.gain.value = 0; }
        try { entry.audio.volume = 1; entry.audio.muted = true; entry.audio.loop = false; entry.audio.pause(); } catch (_) {}
      } else {
        try { entry.audio.volume = 1; entry.audio.muted = true; entry.audio.loop = false; entry.audio.pause(); } catch (_) {}
      }
      if (reset) {
        this._audioDiagLog('PARK:PAUSED', entry, { reason:'silence-reset' });
        // Do not assign 0 to an element that is already at 0. On iOS/WebKit a
        // muted, looping media element can turn redundant 0 -> 0 assignments
        // into an endless seeking/seeked storm (and eventually interrupt the
        // audio session). Only rewind when the playhead has actually moved.
        try {
          const t = Number(entry.audio.currentTime);
          if (Number.isFinite(t) && t > 0.18 && !entry.audio.seeking) entry.audio.currentTime = 0;
        } catch (_) {}
      }
    }

    _clearIOSOneShotLifetime(entry) {
      if (!entry) return;
      const cleanup = entry.__spOneShotCleanup;
      entry.__spOneShotCleanup = null;
      if (cleanup) cleanup();
    }

    _scheduleIOSOneShotSilence(entry, command, startAt, next = null) {
      if (!entry?.audio || !entry.active) return;
      this._clearIOSOneShotLifetime(entry);
      if (entry.timer) { clearTimeout(entry.timer); entry.timer = null; }
      const audio = entry.audio;
      const token = entry.__spActivationToken;
      const current = () => entry.active && entry.__spActivationToken === token;
      const finish = () => {
        if (!current()) return;
        this._silenceIOSBankEntry(entry, true);
      };
      // An unbounded SE is done when the media timeline actually ends, not
      // when its nominal duration has elapsed on a wall clock. Safari may
      // buffer or stall after play() resolves. A duration-based timer then
      // cuts off the remainder of narration.
      const onEnded = () => {
        if (!current() || !audio.ended) return;
        finish();
        if (next && !this.destroyed) next();
      };
      const onError = () => { if (current()) finish(); };
      entry.__spOneShotCleanup = () => {
        audio.removeEventListener('ended', onEnded);
        audio.removeEventListener('error', onError);
      };
      audio.addEventListener('ended', onEnded);
      audio.addEventListener('error', onError);
      if (audio.ended) { onEnded(); return; }

      // Preserve explicitly authored stop limits. No fallback timeout is
      // imposed on unspecified duration, even before metadata is loaded.
      let ms = Math.max(0, asNumber(command.stopAfter, 0));
      if (!(ms > 0) && command.stopAt != null) {
        ms = Math.max(0, (Math.max(0, asNumber(command.stopAt, 0)) - startAt) * 1000);
      }
      if (ms > 0) entry.timer = setTimeout(finish, ms);
    }

    _activateIOSBankEntry(entry, options = {}) {
      if (!entry?.audio) return false;
      const audio = entry.audio;
      const startAt = Math.max(0, asNumber(options.startAt, 0));
      const target = clamp(asNumber(options.target, 1), 0, 1);
      const fadeIn = Math.max(0, asNumber(options.fadeIn, 0));
      const seek = options.seek !== false && startAt > 0.001;
      this._audioDiagLog('AM1:CUE', entry, {startAt,target,fadeIn,seek});

      entry.active = true;
      entry.targetVolume = target;
      entry.__spActivationToken = (entry.__spActivationToken || 0) + 1;
      const token = entry.__spActivationToken;
      const cueStartedAt = performance.now();
      entry.__spGainFadeToken = (entry.__spGainFadeToken || 0) + 1;

      // One Scene cue is the only conductor. No START-prime, no silent playback,
      // no 0->0 seek. Configure the audible gate BEFORE play() so the actual
      // Scene gesture starts the real source directly.
      try {
        audio.loop = options.loop === true;
        audio.volume = entry.gainNode ? 1 : target;
        audio.muted = this.muted;
      } catch (_) {}
      if (entry.gainNode && this.audioContext) {
        try {
          const g = entry.gainNode.gain;
          g.cancelScheduledValues(this.audioContext.currentTime);
          g.setValueAtTime(fadeIn > 0 ? 0 : target, this.audioContext.currentTime);
        } catch (_) {}
      }

      const ctx = this.audioContext;
      if (ctx && ctx.state !== 'running') {
        this._primeAudioContext(ctx);
        try { ctx.resume()?.catch?.(()=>{}); } catch (_) {}
      }

      let seekDone = !seek;
      let playStarted = false;
      let opened = false;
      const open = () => {
        if (opened || !entry.active || entry.__spActivationToken !== token || !playStarted || !seekDone) return;
        opened = true;
        this._ahProbe?.(entry.channel+' 再生開始まで '+Math.round(performance.now()-cueStartedAt)+'ms');
        if (entry.gainNode && !this.muted && fadeIn > 0) this._setIOSBankEntryVolume(entry, target, fadeIn);
        this._audioDiagLog('AM1:PLAYING', entry, {startAt,target,fadeIn,latency:Math.round(performance.now()-cueStartedAt)});
        emit(this.host,'sceneplayer:audiocueopen',{channel:entry.channel,src:entry.src,latency:Math.round(performance.now()-cueStartedAt),transport:'ios-audio-manager-v1'});
        if (typeof options.onOpened === 'function') { try { options.onOpened(); } catch (_) {} }
      };

      const startPlay = () => {
        if (!entry.active || entry.__spActivationToken !== token) return;
        let p;
        try { p = audio.play(); }
        catch (error) {
          this._audioDiagLog('AM1:PLAY_THROW',entry,{error:String(error?.message||error)});
          return;
        }
        if (p?.then) p.then(()=>{
          if (entry.__spActivationToken !== token) return;
          playStarted = !audio.paused;
          this._audioDiagLog('AM1:PLAY_RESOLVED',entry,{startAt});
          open();
        }).catch((error)=>{
          if (entry.__spActivationToken !== token) return;
          this._audioDiagLog('AM1:PLAY_REJECTED',entry,{error:String(error?.message||error)});
          emit(this.host,'sceneplayer:iosmediabankwakeblocked',{channel:entry.channel,src:entry.src,error});
        });
        else { playStarted = !audio.paused; open(); }
      };

      if (!seek) {
        // startAt=0 is by far the common path. Do not write currentTime at all.
        startPlay();
      } else {
        const doSeek = () => {
          if (!entry.active || entry.__spActivationToken !== token) return;
          const dur = Number(audio.duration);
          if (!(audio.readyState >= 1) || !Number.isFinite(dur) || dur <= 0) {
            audio.addEventListener('loadedmetadata', doSeek, {once:true});
            try { if (audio.readyState === 0) audio.load(); } catch (_) {}
            return;
          }
          const targetTime = Math.min(startAt, Math.max(0, dur - 0.001));
          const onSeeked = () => { if (entry.__spActivationToken !== token) return; seekDone=true; this._audioDiagLog('AM1:SEEKED',entry,{targetTime}); startPlay(); };
          audio.addEventListener('seeked', onSeeked, {once:true});
          try { audio.currentTime = targetTime; }
          catch (_) { seekDone=true; startPlay(); }
        };
        doSeek();
      }
      return true;
    }

    _playIOSBankOneShot(command, next = null) {
      const entry = this._iosBankEntry('oneshot', command?.src);
      if (!entry?.audio) return false;
      this._clearIOSOneShotLifetime(entry);
      if (entry.timer) { clearTimeout(entry.timer); entry.timer = null; }
      const startAt = Math.max(0, asNumber(command.startAt, 0));
      const target = clamp(asNumber(command.volume, 1), 0, 1);
      const fadeIn = Math.max(0, asNumber(command.fadeIn, 0));
      this._activateIOSBankEntry(entry, {
        startAt,
        target,
        fadeIn,
        seek:true,
        loop:false,
        // Start the SE lifetime only after the bank member is actually audible.
        // Otherwise a suspended iPhone element can spend part (or all) of its
        // timer asleep, producing the old clipped / missing first hit.
        onOpened: () => this._scheduleIOSOneShotSilence(entry, command, startAt, next)
      });
      emit(this.host, 'sceneplayer:audioplaystarted', { channel:'oneshot', role:command.role || 'se', action:'play', src:command.src, transport:'ios-live-media-bank' });
      emit(this.host, 'sceneplayer:oneshot', { command, transport:'ios-live-media-bank' });
      return true;
    }

    _startIOSBankPersistent(channel, command, reconstruct = false, forceSeek = false) {
      const entry = this._iosBankEntry(channel, command?.src);
      if (!entry?.audio) return false;
      const previous = this._iosPersistentEntry?.[channel];
      if (previous && previous !== entry) this._silenceIOSBankEntry(previous, false);
      const audio = entry.audio;
      const sameSrc = this.audioState[channel]?.src === command.src;
      const shouldSeek = forceSeek || !sameSrc || (!reconstruct && command.restart === true);
      const startAt = Math.max(0, asNumber(command.startAt, 0));
      const target = clamp(asNumber(command.volume, 1), 0, 1);
      const fadeIn = reconstruct ? 0 : Math.max(0, asNumber(command.fadeIn, 0));
      if (entry.timer) { clearTimeout(entry.timer); entry.timer = null; }
      entry.active = true;
      entry.targetVolume = target;
      this._iosPersistentEntry[channel] = entry;
      this._activateIOSBankEntry(entry, {
        startAt,
        target,
        fadeIn,
        seek: shouldSeek,
        loop: command.loop !== false
      });
      this.audioState[channel] = {
        src: command.src,
        volume: target,
        loop: command.loop !== false,
        startAt,
        stopAt: command.stopAt == null ? null : Math.max(0, asNumber(command.stopAt, 0)),
        fadeOut: Math.max(0, asNumber(command.fadeOut, 0))
      };
      // AH00-03A. A stall must not count towards the end of a track.
      entry.__ahStopWatch?.();
      const token=entry.__spActivationToken;
      const current=()=>entry.active && token===entry.__spActivationToken && this._iosPersistentEntry[channel]===entry;
      const after=Math.max(0,asNumber(command.stopAfter,0));
      const limit=command.stopAt==null ? null : Math.max(0,asNumber(command.stopAt,0));
      let previousTime=0;
      const check=()=>{
        if (!current()) return;
        const pos=audio.currentTime;
        if (!after && limit!=null && pos>=limit) { this._stopPersistentChannel(channel,command.fadeOut||0); return; }
        const duration=Number(audio.duration);
        const bounded=Number.isFinite(duration) && duration>0;
        const wrapped=bounded && !audio.seeking && previousTime>duration*.85 && pos<duration*.15;
        previousTime=pos;
        if (command.loop===false && audio.loop) audio.loop=false;
        if (command.loop===false && (audio.ended || (bounded && pos>=duration) || wrapped)) {
          this._ahProbe?.(channel+' 終了 '+audio.currentTime.toFixed(2)+'s');
          this._markBgmEnd(channel,command);
          this._silenceIOSBankEntry(entry,true);
          this._iosPersistentEntry[channel]=null;
          this.audioState[channel]=null;
          emit(this.host,'sceneplayer:audiostop',{channel,transport:'ios-live-media-bank'});
        }
      };
      this._ahProbe?.((this.index+1)+' '+channel+' loop '+(audio.loop?'ON':'OFF')+' PAST '+((command.sourceCommand||command).replayAfterEndInPast===false?'OFF':'ON'));
      audio.onended=check;
      audio.addEventListener('timeupdate',check);
      entry.__ahStopWatch=()=>{
        audio.removeEventListener('timeupdate',check);
        if(audio.onended===check)audio.onended=null;
        entry.__ahStopWatch=null;
      };
      if(after>0)entry.timer=setTimeout(()=>{if(current())this._stopPersistentChannel(channel,command.fadeOut||0);},after);
      emit(this.host, 'sceneplayer:audioplaystarted', { channel, action:'start', src:command.src, transport:'ios-live-media-bank' });
      emit(this.host, 'sceneplayer:audiostart', { channel, command, reconstruct, transport:'ios-live-media-bank' });
      return true;
    }

    _preloadAudioBuffer(src) {
      const key = String(src || '').trim();
      if (!key || !this._iosBufferAudio) return Promise.resolve(null);
      if (this._bufferAudioCache.has(key)) return Promise.resolve(this._bufferAudioCache.get(key));
      if (this._bufferAudioPromises.has(key)) return this._bufferAudioPromises.get(key);
      const ctx = this._ensureAudioContext();
      if (!ctx || typeof fetch !== 'function') return Promise.resolve(null);
      const job = fetch(key, { mode: 'cors', credentials: 'omit' })
        .then((res) => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.arrayBuffer(); })
        .then((bytes) => new Promise((resolve, reject) => {
          try {
            const cloned = bytes.slice(0);
            const maybe = ctx.decodeAudioData(cloned, resolve, reject);
            if (maybe && typeof maybe.then === 'function') maybe.then(resolve).catch(reject);
          } catch (e) { reject(e); }
        }))
        .then((buffer) => {
          this._bufferAudioCache.set(key, buffer);
          emit(this.host, 'sceneplayer:audiobufferready', { src: key, duration: buffer?.duration || 0 });
          return buffer;
        })
        .catch((error) => {
          emit(this.host, 'sceneplayer:audiobuffererror', { src: key, error });
          return null;
        })
        .finally(() => this._bufferAudioPromises.delete(key));
      this._bufferAudioPromises.set(key, job);
      return job;
    }

    _preloadDocumentAudioBuffers() {
      if (!this._iosBufferAudio) return Promise.resolve(false);
      const sources = this._allDocumentAudioSources();
      if (!sources.length) return Promise.resolve(true);
      return Promise.allSettled(sources.map((src) => this._preloadAudioBuffer(src))).then(() => true);
    }

    _fadeBufferGain(gainNode, target, duration = 0) {
      const ctx = this.audioContext;
      if (!ctx || !gainNode) return;
      const t = ctx.currentTime;
      const current = Number.isFinite(gainNode.gain.value) ? gainNode.gain.value : 1;
      try {
        gainNode.gain.cancelScheduledValues(t);
        gainNode.gain.setValueAtTime(current, t);
        if (duration > 0) gainNode.gain.linearRampToValueAtTime(target, t + duration / 1000);
        else gainNode.gain.setValueAtTime(target, t);
      } catch (_) { gainNode.gain.value = target; }
    }

    _playBufferedOneShot(command) {
      if (!this._iosBufferAudio || !command?.src) return false;
      const buffer = this._bufferAudioCache.get(String(command.src));
      const ctx = this._ensureAudioContext();
      if (!buffer || !ctx || ctx.state !== 'running') return false;
      try {
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        source.loop = command.loop === true;
        const target = this.muted ? 0 : clamp(asNumber(command.volume, 1), 0, 1);
        const fadeIn = Math.max(0, asNumber(command.fadeIn, 0));
        gain.gain.value = fadeIn > 0 ? 0 : target;
        source.connect(gain); gain.connect(ctx.destination);
        const startAt = Math.max(0, asNumber(command.startAt, 0));
        source.start(0, Math.min(startAt, Math.max(0, buffer.duration - 0.001)));
        if (fadeIn > 0) this._fadeBufferGain(gain, target, fadeIn);
        const record = { source, gain, command };
        this._bufferOneShots.add(record);
        const cleanup = () => { this._bufferOneShots.delete(record); try { source.disconnect(); gain.disconnect(); } catch (_) {} };
        source.onended = cleanup;
        const stopAfter = Math.max(0, asNumber(command.stopAfter, 0));
        if (stopAfter > 0) this._audioTimeout(() => { try { source.stop(); } catch (_) {} }, stopAfter);
        if (command.stopAt != null) {
          const stopAt = Math.max(0, asNumber(command.stopAt, 0));
          const remain = Math.max(0, stopAt - startAt) * 1000;
          if (remain > 0) this._audioTimeout(() => { try { source.stop(); } catch (_) {} }, remain);
        }
        emit(this.host, 'sceneplayer:audioplaystarted', { channel:'oneshot', role:command.role || 'se', action:'play', src:command.src, transport:'audio-buffer' });
        emit(this.host, 'sceneplayer:oneshot', { command });
        return true;
      } catch (error) {
        emit(this.host, 'sceneplayer:audiobufferplayerror', { channel:'oneshot', src:command.src, error });
        return false;
      }
    }

    _stopBufferedPersistent(channel, fadeOut = 0) {
      const rec = this._bufferPersistent?.[channel];
      if (!rec) return false;
      rec.stopping = true;
      const stop = () => {
        try { rec.source.stop(); } catch (_) {}
        try { rec.source.disconnect(); rec.gain.disconnect(); } catch (_) {}
        if (this._bufferPersistent[channel] === rec) this._bufferPersistent[channel] = null;
      };
      if (fadeOut > 0) { this._fadeBufferGain(rec.gain, 0, fadeOut); this._audioTimeout(stop, fadeOut + 20); }
      else stop();
      return true;
    }

    _startBufferedPersistent(channel, command, reconstruct = false, forceSeek = false) {
      if (!this._iosBufferAudio || !command?.src) return false;
      const buffer = this._bufferAudioCache.get(String(command.src));
      const ctx = this._ensureAudioContext();
      if (!buffer || !ctx || ctx.state !== 'running') return false;
      const existing = this._bufferPersistent[channel];
      const sameSrc = existing?.src === command.src;
      if (sameSrc && reconstruct && channel === 'bgm' && !forceSeek) return true;
      if (existing) this._stopBufferedPersistent(channel, 0);
      try {
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        source.loop = command.loop !== false;
        const target = this.muted ? 0 : clamp(asNumber(command.volume, 1), 0, 1);
        const fadeIn = reconstruct ? 0 : Math.max(0, asNumber(command.fadeIn, 0));
        gain.gain.value = fadeIn > 0 ? 0 : target;
        source.connect(gain); gain.connect(ctx.destination);
        const startAt = Math.max(0, asNumber(command.startAt, 0));
        source.start(0, Math.min(startAt, Math.max(0, buffer.duration - 0.001)));
        if (fadeIn > 0) this._fadeBufferGain(gain, target, fadeIn);
        const rec = { source, gain, src: command.src, volume: target, command };
        this._bufferPersistent[channel] = rec;
        source.onended = () => {
          if (this._bufferPersistent[channel] !== rec) return;
          if (!rec.stopping) this._markBgmEnd(channel, command);
          this._bufferPersistent[channel] = null;
        };
        const stopAfter = Math.max(0, asNumber(command.stopAfter, 0));
        if (stopAfter > 0) this._audioTimeout(() => this._stopBufferedPersistent(channel, command.fadeOut || 0), stopAfter);
        if (command.stopAt != null) {
          const stopAt = Math.max(0, asNumber(command.stopAt, 0));
          const remain = Math.max(0, stopAt - startAt) * 1000;
          if (remain > 0) this._audioTimeout(() => this._stopBufferedPersistent(channel, command.fadeOut || 0), remain);
        }
        this.audioState[channel] = { src:command.src, volume:target, loop:command.loop !== false, startAt, stopAt:command.stopAt ?? null, fadeOut:Math.max(0, asNumber(command.fadeOut,0)) };
        emit(this.host, 'sceneplayer:audioplaystarted', { channel, action:'start', src:command.src, transport:'audio-buffer' });
        emit(this.host, 'sceneplayer:audiostart', { channel, command, reconstruct, transport:'audio-buffer' });
        return true;
      } catch (error) {
        emit(this.host, 'sceneplayer:audiobufferplayerror', { channel, src:command.src, error });
        return false;
      }
    }

    _createAudioElement(channel, prepared = null) {
      const audio = prepared || new Audio();
      audio.preload = 'auto';
      audio.dataset.scenePlayerChannel = channel;
      audio.playsInline = true;
      audio.addEventListener('error', () => {
        emit(this.host, 'sceneplayer:audioerror', {
          channel,
          src: audio.currentSrc || audio.src || '',
          transport: audio.__spNativeOnly ? 'native-media' : 'web-audio',
          networkState: audio.networkState,
          readyState: audio.readyState,
          error: audio.error || null
        });
      });
      audio.addEventListener('canplay', () => {
        emit(this.host, 'sceneplayer:audioready', {
          channel,
          src: audio.currentSrc || audio.src || '',
          transport: audio.__spNativeOnly ? 'native-media' : 'web-audio'
        });
      });
      audio.addEventListener('timeupdate', () => {
        const state = this.audioState[channel];
        if (!state || state.stopAt == null) return;
        if (audio.currentTime >= state.stopAt) this._stopPersistentChannel(channel, state.fadeOut || 0);
      });
      return audio;
    }

    _disposeAudioElement(audio) {
      if (!audio) return;
      try { audio.pause(); } catch (_) {}

      const source = this.audioSourceNodes.get(audio);
      const gain = this.audioGainNodes.get(audio);
      try { source?.disconnect(); } catch (_) {}
      try { gain?.disconnect(); } catch (_) {}
      this.audioSourceNodes.delete(audio);
      this.audioGainNodes.delete(audio);

      try {
        audio.removeAttribute('src');
        audio.load();
      } catch (_) {}
    }

    _replacePersistentAudioElement(channel, nativeOnly) {
      const oldAudio = this.audioEls[channel];
      const previousVolume = this._getAudioVolume(oldAudio);

      this._disposeAudioElement(oldAudio);

      const fresh = this._createAudioElement(channel);
      fresh.__spNativeOnly = Boolean(nativeOnly);
      fresh.__spGainValue = previousVolume;
      this.audioEls[channel] = fresh;

      emit(this.host, 'sceneplayer:audiotransportreset', {
        channel,
        from: oldAudio?.__spNativeOnly ? 'native-media' : 'web-audio',
        to: nativeOnly ? 'native-media' : 'web-audio'
      });

      return fresh;
    }

    _ensureAudioContext() {
      if (this.audioContext) return this.audioContext;
      const AudioContextClass = global.AudioContext || global.webkitAudioContext;
      if (!AudioContextClass) return null;
      try {
        this.audioContext = new AudioContextClass();
      } catch (_) {
        this.audioContext = null;
      }
      return this.audioContext;
    }

    _ensureAudioNode(audio) {
      if (!audio) return null;
      if (audio.__spNativeOnly) return null;
      if (this.audioGainNodes.has(audio)) return this.audioGainNodes.get(audio);
      const ctx = this._ensureAudioContext();
      // Important on first iPhone playback: do not route a media element into
      // a suspended AudioContext. WebKit can report media playback as active
      // while the graph is still silent. Let the media element start first,
      // then attach it once the context is actually running.
      if (!ctx || ctx.state !== 'running') return null;
      try {
        const source = ctx.createMediaElementSource(audio);
        const gain = ctx.createGain();
        gain.gain.value = Number.isFinite(audio.__spGainValue) ? audio.__spGainValue : 1;
        source.connect(gain);
        gain.connect(ctx.destination);
        this.audioSourceNodes.set(audio, source);
        this.audioGainNodes.set(audio, gain);
        // Once routed through Web Audio, leave HTMLMediaElement volume at unity.
        // GainNode becomes the single source of truth for volume/fades.
        try { audio.volume = 1; } catch (_) {}
        return gain;
      } catch (error) {
        emit(this.host, 'sceneplayer:audiographerror', { error });
        return null;
      }
    }

    _setAudioVolume(audio, value) {
      const target = clamp(asNumber(value, 1), 0, 1);
      audio.__spGainValue = target;
      const gain = this._ensureAudioNode(audio);
      if (gain && this.audioContext) {
        try { gain.gain.setValueAtTime(target, this.audioContext.currentTime); } catch (_) { gain.gain.value = target; }
      } else {
        // Native-media transport is deliberate for external HTTP(S) audio.
        // On iOS the system may own final hardware volume, but playback remains
        // audible instead of being silenced by a cross-origin Web Audio graph.
        try { audio.volume = target; } catch (_) {}
      }
    }

    _getAudioVolume(audio) {
      if (Number.isFinite(audio?.__spGainValue)) return audio.__spGainValue;
      return clamp(asNumber(audio?.volume, 1), 0, 1);
    }

    _primeAudioContext(ctx) {
      if (!ctx) return;
      try {
        // iOS/WebKit can report a resumed context while the output path is not
        // yet producing audio. Starting a one-sample silent buffer inside the
        // same user gesture explicitly primes the Web Audio render path.
        const buffer = ctx.createBuffer(1, 1, Math.max(8000, ctx.sampleRate || 44100));
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start(0);
      } catch (_) {}
    }

    _flushPendingAudio() {
      if (!this.audioUnlocked || !this.audioPlaybackArmed) return;
      const pending = this.audioPending.splice(0);
      pending.forEach((fn) => {
        try { fn(); } catch (_) {}
      });
    }

    unlockAudio(armPlayback = false) {
      const ctx = this._ensureAudioContext();
      this.audioUnlocked = true;
      if (armPlayback) this.audioPlaybackArmed = true;

      // Keep the call to resume inside the trusted reading gesture, but do not
      // pre-connect media elements while the context is suspended.
      this._primeAudioContext(ctx);
      if (ctx && ctx.state !== 'running') {
        try {
          const resumed = ctx.resume();
          if (resumed && typeof resumed.then === 'function') {
            resumed.then(() => {
              // Do NOT pre-connect idle BGM/Ambient elements here.
              // iOS/WebKit can successfully resolve media.play() after a later
              // src swap while producing silence if that element was already
              // bound to createMediaElementSource(). Let the REAL source start
              // first in _safePlay(), then attach its GainNode there.
            }).catch(() => {});
          }
        } catch (_) {}
      }

      // Flush now so HTMLMediaElement.play() itself is still called from the
      // user's gesture. _safePlay handles delayed graph attachment.
      this._flushPendingAudio();
      const bgVideo=this._currentBackgroundLayer()?.querySelector('video.sp-background-video');
      if(bgVideo && bgVideo._ahVideoConfig?.muted===false && this.audioPlaybackArmed && !this.muted){bgVideo.muted=false;if(!bgVideo._ahHeld && !bgVideo._ahScenePaused && bgVideo._ahVideoConfig.mode!=='freeze')bgVideo.play()?.catch(()=>{});}

      emit(this.host, 'sceneplayer:audiounlock', {
        webAudio: !!ctx,
        armed: this.audioPlaybackArmed,
        contextState: ctx?.state || 'unavailable'
      });
      return true;
    }

    _queueAudio(fn) {
      if (this.audioUnlocked && this.audioPlaybackArmed) return fn();
      this.audioPending.push(fn);
      emit(this.host, 'sceneplayer:audiopending', { count: this.audioPending.length });
      return false;
    }

    releaseOpeningSECues() {
      const cues = this._openingSECues;
      this._openingSECues = null;
      if (cues && !this.destroyed) cues.forEach(schedule => schedule());
    }

    _clearAudioTimers() {
      this._seEpoch=(this._seEpoch||0)+1;
      if (this._openingSECues) this._openingSECues.length = 0;
      this.audioTimers.forEach((timer) => clearTimeout(timer));
      this.audioTimers.length = 0;
      this.audioFadeFrames.forEach((frame) => cancelAnimationFrame(frame));
      this.audioFadeFrames.clear();
    }

    _audioTimeout(fn, delay) {
      const timer = setTimeout(() => {
        const i = this.audioTimers.indexOf(timer);
        if (i >= 0) this.audioTimers.splice(i, 1);
        fn();
      }, Math.max(0, delay));
      this.audioTimers.push(timer);
      return timer;
    }

    _fadeVolume(audio, target, duration, key, done) {
      target = clamp(asNumber(target, this._getAudioVolume(audio)), 0, 1);
      duration = Math.max(0, asNumber(duration, 0));
      const previous = this.audioFadeFrames.get(key);
      if (previous) cancelAnimationFrame(previous);

      const gain = this._ensureAudioNode(audio);
      const ctx = this.audioContext;
      const from = this._getAudioVolume(audio);
      audio.__spGainValue = target;

      // Web Audio path: reliable gain automation on iOS/WebKit.
      if (gain && ctx) {
        try {
          const now = ctx.currentTime;
          if (typeof gain.gain.cancelAndHoldAtTime === 'function') gain.gain.cancelAndHoldAtTime(now);
          else {
            gain.gain.cancelScheduledValues(now);
            gain.gain.setValueAtTime(from, now);
          }
          if (!duration) {
            gain.gain.setValueAtTime(target, now);
            if (done) done();
          } else {
            gain.gain.linearRampToValueAtTime(target, now + duration / 1000);
            this._audioTimeout(() => { if (done) done(); }, duration);
          }
          return;
        } catch (_) {
          // Fall through to HTMLMediaElement/rAF fallback.
        }
      }

      if (!duration) {
        try { audio.volume = target; } catch (_) {}
        this.audioFadeFrames.delete(key);
        if (done) done();
        return;
      }
      const start = performance.now();
      const step = (now) => {
        const t = clamp((now - start) / duration, 0, 1);
        const value = from + (target - from) * t;
        try { audio.volume = value; } catch (_) {}
        if (t < 1) this.audioFadeFrames.set(key, requestAnimationFrame(step));
        else {
          this.audioFadeFrames.delete(key);
          if (done) done();
        }
      };
      this.audioFadeFrames.set(key, requestAnimationFrame(step));
    }

    _safePlay(audio, detail, onStarted) {
      const play = () => {
        const ctx = this._ensureAudioContext();
        let startedCallbackDone = false;
        const finishStart = () => {
          if (startedCallbackDone) return;
          startedCallbackDone = true;
          const attach = () => {
            if (!audio.__spNativeOnly) {
              const gain = this._ensureAudioNode(audio);
              if (gain) this._setAudioVolume(audio, this._getAudioVolume(audio));
            } else {
              try { audio.volume = this._getAudioVolume(audio); } catch (_) {}
            }
            try { audio.muted = false; } catch (_) {}
            if (onStarted) onStarted();
          };
          if (audio.__spNativeOnly || !ctx || ctx.state === 'running') attach();
          else {
            try {
              const r = ctx.resume();
              if (r && typeof r.then === 'function') r.then(attach).catch(attach);
              else attach();
            } catch (_) { attach(); }
          }
        };

        // AUTO priming leaves the element muted on purpose. Real playback must
        // unmute synchronously before play(), otherwise WebKit may report
        // "started" while the authorized element remains inaudible.
        try { audio.muted = false; } catch (_) {}
        // On first iPhone playback, call media.play() before connecting the
        // element to a suspended Web Audio graph. This preserves the trusted
        // user activation that WebKit requires for media start.
        if (!audio.__spNativeOnly && ctx && ctx.state !== 'running' && !this.audioGainNodes.has(audio)) {
          try { audio.muted = true; } catch (_) {}
        } else if (audio.__spNativeOnly) {
          try { audio.muted = false; } catch (_) {}
        }
        let promise;
        try { promise = audio.play(); }
        catch (error) {
          // Manual reading can retry a blocked sound on the next trusted tap.
          // AUTO has no future trusted taps, so globally disarming playback here
          // would make every BGM / Ambient / SE after the first rejection silent.
          // In AUTO, skip only the blocked item and leave the transport armed so
          // later commands still get a chance to play.
          const retryable = detail?.channel !== 'oneshot' && detail?.channel !== 'ending';
          if (!this.auto && retryable) {
            this.audioPlaybackArmed = false;
            this.audioPending.push(() => this._safePlay(audio, detail, onStarted));
          }
          // SE is an event. Never replay a blocked Scene SE on the NEXT tap;
          // doing so made Scene 1 SE overlap Scene 2's own SE.
          emit(this.host, 'sceneplayer:audioblocked', { ...detail, error, auto: this.auto });
          return;
        }
        if (promise && typeof promise.then === 'function') {
          promise.then(finishStart).catch((error) => {
            const retryable = detail?.channel !== 'oneshot' && detail?.channel !== 'ending';
            if (!this.auto && retryable) {
              this.audioPlaybackArmed = false;
              this.audioPending.push(() => this._safePlay(audio, detail, onStarted));
            }
            emit(this.host, 'sceneplayer:audioblocked', { ...detail, error, auto: this.auto });
          });
        } else finishStart();
      };
      this._queueAudio(play);
    }


    _collectFutureAudioSources() {
      const sources = { bgm: '', ambient: '', oneshot: [] };
      if (!this.document) return sources;
      const seen = new Set();
      const scenes = Array.isArray(this.document.scenes) ? this.document.scenes : [];
      for (let i = Math.max(0, this.index); i < scenes.length; i += 1) {
        const commands = [...(Array.isArray(scenes[i]?.audio) ? scenes[i].audio : []),...(scenes[i]?.presentation?.additionalImages||[]).filter(a=>a?.se?.src).map(a=>({channel:"oneshot",action:"play",src:a.se.src}))];
        for (const command of commands) {
          if (!command?.src) continue;
          const action = command.action || 'play';
          if (!(action === 'play' || action === 'start')) continue;
          if (command.channel === 'bgm' && !sources.bgm) sources.bgm = command.src;
          else if (command.channel === 'ambient' && !sources.ambient) sources.ambient = command.src;
          else if (command.channel === 'oneshot' && !seen.has(command.src)) {
            seen.add(command.src);
            sources.oneshot.push(command.src);
          }
        }
      }
      const ending = Array.isArray(this.document?.ending?.audio) ? this.document.ending.audio : [];
      for (const command of ending) {
        if (command?.channel !== 'oneshot' || !command.src || seen.has(command.src)) continue;
        const action = command.action || 'play';
        if (!(action === 'play' || action === 'start')) continue;
        seen.add(command.src);
        sources.oneshot.push(command.src);
      }
      return sources;
    }

    _primeMediaElement(audio, src = '') {
      if (!audio || audio.__spInUse || audio.__spPriming || !audio.paused) return Promise.resolve(true);

      // AUTO on iPhone needs each future HTMLMediaElement to have been started
      // once by the AUTO button gesture. Prime the ACTUAL source on the SAME
      // stable element while muted, await the play(), then pause it BEFORE any
      // AUTO timer is scheduled. Because we wait for every prime to settle,
      // no delayed pause can race with the real Scene playback.
      const targetSrc = String(src || audio.__spLoadedSrc || '').trim();
      if (!targetSrc) return Promise.resolve(true);
      const token = (audio.__spPrimeToken || 0) + 1;
      audio.__spPrimeToken = token;
      audio.__spPriming = true;
      audio.__spAuthorized = false;
      try {
        audio.pause();
        audio.loop = false;
        // Keep priming off the Web Audio graph. The real source is connected
        // only after its audible play() succeeds.
        if (this.audioSourceNodes.has(audio) || this.audioGainNodes.has(audio)) {
          // A graph-bound element is source-stable; never repurpose it.
          audio.__spPriming = false;
          return Promise.resolve(audio.__spLoadedSrc === targetSrc);
        }
        this._prepareAudioTransport(audio, targetSrc);
        if (audio.src !== targetSrc && audio.currentSrc !== targetSrc) {
          audio.src = targetSrc;
          try { audio.load(); } catch (_) {}
        }
        audio.__spLoadedSrc = targetSrc;
        try { audio.muted = true; } catch (_) {}
        const promise = audio.play();
        return Promise.resolve(promise).then(() => {
          if (audio.__spPrimeToken !== token) return true;
          try { audio.pause(); } catch (_) {}
          try { audio.currentTime = 0; } catch (_) {}
          audio.__spPriming = false;
          audio.__spAuthorized = true;
          emit(this.host, 'sceneplayer:audioprimed', { src: targetSrc, channel: audio.dataset.scenePlayerChannel || '' });
          return true;
        }).catch((error) => {
          if (audio.__spPrimeToken === token) audio.__spPriming = false;
          emit(this.host, 'sceneplayer:audioprimeblocked', { src: targetSrc, channel: audio.dataset.scenePlayerChannel || '', error });
          return false;
        });
      } catch (error) {
        if (audio.__spPrimeToken === token) audio.__spPriming = false;
        emit(this.host, 'sceneplayer:audioprimeblocked', { src: targetSrc, channel: audio.dataset.scenePlayerChannel || '', error });
        return Promise.resolve(false);
      }
    }

    _oneShotElementForSource(src) {
      const targetSrc = String(src || '').trim();
      if (!targetSrc) return null;
      // Once an Audio element is routed through MediaElementSource on iOS,
      // changing its src can yield play()=resolved but SILENT audio. Pin each
      // reusable one-shot element to one source instead of recycling it across
      // Scene SE / ending SE files.
      let audio = this.oneshotPool.find((item) => item && item.__spLoadedSrc === targetSrc && !item.__spInUse && !item.__spPriming && item.paused);
      if (!audio) {
        audio = this.oneshotPool.find((item) => item && !item.__spLoadedSrc && !item.__spInUse && !item.__spPriming && item.paused);
      }
      if (!audio) {
        audio = this._createAudioElement(`oneshot-${this.oneshotPool.length + 1}`);
        audio.__spInUse = false;
        audio.__spPriming = false;
        audio.__spAuthorized = false;
        this.oneshotPool.push(audio);
      }
      if (!audio.__spLoadedSrc) audio.__spLoadedSrc = targetSrc;
      return audio;
    }

    _primeFutureAudioPlayback(options = {}) {
      if (!this.document || !this.audioUnlocked || !this.audioPlaybackArmed) return Promise.resolve(false);
      const primePersistent = options.persistent !== false;
      const sources = this._collectFutureAudioSources();
      const jobs = [];

      if (primePersistent) {
        if (sources.bgm && this.audioEls?.bgm?.paused) jobs.push(this._primeMediaElement(this.audioEls.bgm, sources.bgm));
        if (sources.ambient && this.audioEls?.ambient?.paused) jobs.push(this._primeMediaElement(this.audioEls.ambient, sources.ambient));
      }

      for (const src of sources.oneshot) {
        const audio = this._oneShotElementForSource(src);
        if (audio && !audio.__spInUse && !audio.__spPriming && audio.paused) jobs.push(this._primeMediaElement(audio, src));
      }

      return Promise.allSettled(jobs).then(() => true);
    }

    _acquireOneShotElement(src = '') {
      const audio = this._oneShotElementForSource(src);
      if (!audio) return null;
      audio.__spPrimeToken = (audio.__spPrimeToken || 0) + 1;
      audio.__spPriming = false;
      audio.__spInUse = true;
      return audio;
    }

    _stopPersistentChannel(channel, fadeOut = 0) {
      if (this._iosStableMediaBank) {
        const entry = this._iosPersistentEntry?.[channel];
        if (entry) {
          const generation = entry.__spActivationToken;
          const finish = () => { requestAnimationFrame(() => requestAnimationFrame(() => { if (this._iosPersistentEntry[channel]!==entry || generation!==entry.__spActivationToken) return; this._silenceIOSBankEntry(entry, true); if (this._iosPersistentEntry[channel] === entry) this._iosPersistentEntry[channel] = null; this.audioState[channel] = null; emit(this.host, 'sceneplayer:audiostop', { channel, transport:'ios-live-media-bank' }); })); };
          if (fadeOut > 0) {
            // Do not trust entry.active alone here. On iPhone the stable media
            // element can still be audibly playing while bookkeeping has already
            // flipped during a Scene transition. Ensure a programmable GainNode
            // exists, then always honor the authored STOP fade before silencing.
            if (!entry.gainNode) this._ensureIOSBankGain(entry);
            this._setIOSBankEntryVolume(entry, 0, fadeOut, finish);
          } else finish();
        } else this.audioState[channel] = null;
        return;
      }
      if (this._bufferPersistent?.[channel]) { this._stopBufferedPersistent(channel, fadeOut); this.audioState[channel] = null; return; }
      const audio = this.audioEls[channel];
      if (!audio) return;
      const finish = () => {
        audio.pause();
        try { audio.currentTime = 0; } catch (_) {}
        this.audioState[channel] = null;
        emit(this.host, 'sceneplayer:audiostop', { channel });
      };
      if (fadeOut > 0 && !audio.paused) this._fadeVolume(audio, 0, fadeOut, channel, finish);
      else finish();
    }

    _markBgmEnd(channel, command) {
      const cue = command.sourceCommand || command;
      if (channel === 'bgm' && cue.loop === false && cue.replayAfterEndInPast === false) {
        this._finishedBgmCues.add(cue);
      }
    }

    _startPersistentChannel(channel, command, reconstruct = false, forceSeek = false) {
      if (!reconstruct && channel === 'bgm') this._finishedBgmCues.delete(command);
      if (this._iosStableMediaBank && this._startIOSBankPersistent(channel, command, reconstruct, forceSeek)) return;
      if (this._startBufferedPersistent(channel, command, reconstruct, forceSeek)) return;
      let audio = this.audioEls[channel];
      if (!audio || !command.src) return;
      audio.__spPrimeToken = (audio.__spPrimeToken || 0) + 1;
      audio.__spPriming = false;

      const desiredNativeOnly = this._isExternalHttpAudio(command.src) && !this._isCorsWebAudioAsset(command.src);
      const hasWebAudioGraph = this.audioSourceNodes.has(audio) || this.audioGainNodes.has(audio);
      const currentNativeOnly = audio.__spNativeOnly === true;

      // A media element that has ever been routed through
      // createMediaElementSource() is not reused for native external playback.
      // Likewise, switching back to the Web Audio route gets a fresh element.
      if (
        currentNativeOnly !== desiredNativeOnly ||
        (desiredNativeOnly && hasWebAudioGraph)
      ) {
        audio = this._replacePersistentAudioElement(channel, desiredNativeOnly);
      }

      const sameSrc = this.audioState[channel]?.src === command.src;
      // Audio semantics:
      // BGM = continued time -> history keeps the current playback position when
      // the same source is still active.
      // Ambient = sound that existed there -> history restores that Scene-state
      // from its own startAt, even when the same source is already playing.
      // SE = event -> handled separately as a one-shot on explicit Scene landing.
      const shouldSeek = forceSeek || !sameSrc || (!reconstruct && command.restart === true);
      const targetVolume = clamp(asNumber(command.volume, 1), 0, 1);
      const startAt = Math.max(0, asNumber(command.startAt, 0));

      if (!sameSrc) {
        this._prepareAudioTransport(audio, command.src);
        audio.src = command.src;
        try { audio.load(); } catch (_) {}
      }
      if (channel === 'bgm') audio.onended = () => this._markBgmEnd(channel, command);
      audio.loop = command.loop !== false;
      if (shouldSeek) {
        try { audio.currentTime = startAt; } catch (_) {
          audio.addEventListener('loadedmetadata', () => { try { audio.currentTime = startAt; } catch (_) {} }, { once: true });
        }
      }
      const fadeIn = reconstruct ? 0 : Math.max(0, asNumber(command.fadeIn, 0));
      this._setAudioVolume(audio, fadeIn > 0 ? 0 : targetVolume);
      this.audioState[channel] = {
        src: command.src,
        volume: targetVolume,
        loop: command.loop !== false,
        startAt,
        stopAt: command.stopAt == null ? null : Math.max(0, asNumber(command.stopAt, 0)),
        fadeOut: Math.max(0, asNumber(command.fadeOut, 0))
      };
      this._safePlay(audio, { channel, action: 'start', src: command.src }, () => {
        if (fadeIn > 0) this._fadeVolume(audio, targetVolume, fadeIn, channel);
        const stopAfter = Math.max(0, asNumber(command.stopAfter, 0));
        if (stopAfter > 0) this._audioTimeout(() => this._stopPersistentChannel(channel, command.fadeOut || 0), stopAfter);
      });
      emit(this.host, 'sceneplayer:audiostart', { channel, command, reconstruct });
    }

    _volumePersistentChannel(channel, command) {
      if (this._iosStableMediaBank) {
        const entry = this._iosPersistentEntry?.[channel];
        if (!entry || !this.audioState[channel]) return;
        const target = clamp(asNumber(command.volume, this.audioState[channel].volume), 0, 1);
        this.audioState[channel].volume = target; entry.targetVolume = target;
        this._setIOSBankEntryVolume(entry, target, Math.max(0, asNumber(command.fade, 0)));
        emit(this.host, 'sceneplayer:audiovolume', { channel, volume: target, transport:'ios-live-media-bank' });
        return;
      }
      const buffered = this._bufferPersistent?.[channel];
      if (buffered) {
        const target = this.muted ? 0 : clamp(asNumber(command.volume, buffered.volume ?? 1), 0, 1);
        buffered.volume = target;
        if (this.audioState[channel]) this.audioState[channel].volume = target;
        this._fadeBufferGain(buffered.gain, target, Math.max(0, asNumber(command.fade, 0)));
        emit(this.host, 'sceneplayer:audiovolume', { channel, volume: target, transport:'audio-buffer' });
        return;
      }
      const audio = this.audioEls[channel];
      if (!audio || !this.audioState[channel]) return;
      const target = clamp(asNumber(command.volume, this.audioState[channel].volume), 0, 1);
      this.audioState[channel].volume = target;
      this._fadeVolume(audio, target, Math.max(0, asNumber(command.fade, 0)), channel);
      emit(this.host, 'sceneplayer:audiovolume', { channel, volume: target });
    }

    _duckPersistentChannel(channel, command) {
      if (this._iosStableMediaBank) {
        const entry = this._iosPersistentEntry?.[channel];
        const state = this.audioState[channel];
        if (!entry || !state) return;
        const restore = state.volume;
        const target = clamp(asNumber(command.volume, 0.22), 0, 1);
        const fade = Math.max(0, asNumber(command.fade, 250));
        const hold = Math.max(0, asNumber(command.hold, 1200));
        this._setIOSBankEntryVolume(entry, target, fade);
        this._audioTimeout(() => this._setIOSBankEntryVolume(entry, this.muted ? 0 : restore, fade), fade + hold);
        emit(this.host, 'sceneplayer:audioduck', { channel, volume: target, hold, transport:'ios-live-media-bank' });
        return;
      }
      const buffered = this._bufferPersistent?.[channel];
      if (buffered) {
        const restore = buffered.volume ?? 1;
        const target = clamp(asNumber(command.volume, 0.22), 0, 1);
        const fade = Math.max(0, asNumber(command.fade, 250));
        const hold = Math.max(0, asNumber(command.hold, 1200));
        this._fadeBufferGain(buffered.gain, target, fade);
        this._audioTimeout(() => this._fadeBufferGain(buffered.gain, restore, fade), fade + hold);
        emit(this.host, 'sceneplayer:audioduck', { channel, volume: target, hold, transport:'audio-buffer' });
        return;
      }
      const audio = this.audioEls[channel];
      const state = this.audioState[channel];
      if (!audio || !state) return;
      const restore = state.volume;
      const target = clamp(asNumber(command.volume, 0.22), 0, 1);
      const fade = Math.max(0, asNumber(command.fade, 250));
      const hold = Math.max(0, asNumber(command.hold, 1200));
      this._fadeVolume(audio, target, fade, channel);
      this._audioTimeout(() => this._fadeVolume(audio, restore, fade, channel), fade + hold);
      emit(this.host, 'sceneplayer:audioduck', { channel, volume: target, hold });
    }

    _playOneShot(command, onEnded = null) {
      if (!command.src) return;
      if (this._iosStableMediaBank && this._playIOSBankOneShot(command, onEnded)) return;
      if (this._playBufferedOneShot(command)) return;
      const audio = this._acquireOneShotElement(command.src);
      if (!audio) return;
      this._prepareAudioTransport(audio, command.src);
      if (audio.src !== command.src && audio.currentSrc !== command.src) {
        // This should only happen on a fresh, not-yet-graph-bound element.
        audio.src = command.src;
        audio.__spLoadedSrc = command.src;
        try { audio.load(); } catch (_) {}
      }
      audio.loop = command.loop === true;
      const targetVolume = clamp(asNumber(command.volume, 1), 0, 1);
      const fadeIn = Math.max(0, asNumber(command.fadeIn, 0));
      this._setAudioVolume(audio, fadeIn > 0 ? 0 : targetVolume);
      const startAt = Math.max(0, asNumber(command.startAt, 0));
      if (startAt > 0) {
        audio.addEventListener('loadedmetadata', () => { try { audio.currentTime = startAt; } catch (_) {} }, { once: true });
      }
      const cleanup = () => {
        this.oneshots.delete(audio);
        audio.removeEventListener('ended', cleanup);
        audio.__spInUse = false;
        audio.loop = false;
        if (typeof onEnded === 'function') { try { onEnded(); } catch (_) {} }
      };
      audio.addEventListener('ended', cleanup);
      this.oneshots.add(audio);
      const fadeKey = `oneshot:${Date.now()}:${Math.random()}`;
      this._safePlay(audio, { channel: 'oneshot', role: command.role || 'se', action: 'play', src: command.src }, () => {
        if (fadeIn > 0) this._fadeVolume(audio, targetVolume, fadeIn, fadeKey);
        const stopAfter = Math.max(0, asNumber(command.stopAfter, 0));
        if (stopAfter > 0) this._audioTimeout(() => { audio.pause(); cleanup(); }, stopAfter);
      });
      if (command.stopAt != null) {
        const stopAt = Math.max(0, asNumber(command.stopAt, 0));
        const onTime = () => {
          if (audio.currentTime >= stopAt) { audio.pause(); audio.removeEventListener('timeupdate', onTime); cleanup(); }
        };
        audio.addEventListener('timeupdate', onTime);
      }
      emit(this.host, 'sceneplayer:oneshot', { command });
    }

    _ahProbe(line) {
      if(this.document?.title!=='あ箱｜iPhone 音声テスト 03' || !this.host?.appendChild)return;
      let el=this.host.querySelector('[data-ah-audio-test]');
      if(!el){
        el=document.createElement('div');el.dataset.ahAudioTest='1';
        el.style.cssText='position:fixed;top:max(54px,env(safe-area-inset-top));left:5%;width:90%;background:#071622ed;color:white;white-space:pre-line;text-align:center;font:13px/1.5 monospace;pointer-events:none;z-index:2147483646;border-radius:9px;writing-mode:horizontal-tb';
        this.host.appendChild(el);
      }
      this._ahLines=[...(this._ahLines||[]),line].slice(-3);
      el.textContent='AH03A  '+this._ahLines.join('\n');
    }

    _applyAudioCommand(command, reconstruct = false) {
      if (!command || typeof command !== 'object') return;
      const channel = command.channel;
      const action = command.action;
      if (channel === 'bgm' || channel === 'ambient' || channel === 'oneshot') {
        const entry = this._iosBankEntry?.(channel, command.src);
        this._audioDiagLog('CMD:'+String(channel)+':'+String(action), entry, {reconstruct, startAt:command.startAt||0, fadeIn:command.fadeIn||0, fadeOut:command.fadeOut||0, volume:command.volume});
      }
      if (channel === 'oneshot') {
        // One-shots represent an event, so history reconstruction never replays them.
        if (!reconstruct && (action === 'play' || action === 'start')) {
          // V52: authorable SE timing. `delay` and `repeat` were already written
          // by Studio but the Player ignored both fields. Delay is before the
          // first hit; repeat schedules additional hits after the previous clip
          // duration when known (fallback 250ms), preserving one-shot semantics.
          const delay = Math.max(0, asNumber(command.delay, 0));
          const repeat = Math.max(1, Math.round(asNumber(command.repeat, 1)));
          // V53: chain repeats from the actual `ended` event. The old
          // duration probe usually had NaN before metadata loaded, fell back to
          // 250ms and caused overlapping/incorrect repeat counts.
          const epoch=this._seEpoch;
          const number=this.index+1;
          let base=performance.now();
          this._ahProbe?.(number+' SE 設定 '+delay+'ms ×'+repeat);
          const playSeries = (remaining) => {
            if (remaining <= 0 || epoch!==this._seEpoch || this.destroyed) return;
            this._ahProbe?.(number+' 再生指示 +'+Math.round(performance.now()-base)+'ms');
            this._playOneShot(command, remaining > 1 ? () => playSeries(remaining - 1) : null);
          };
          if (delay > 0) {
            const schedule = () => {base=performance.now();this._audioTimeout(() => playSeries(repeat), delay);};
            if (this._openingSECues) this._openingSECues.push(schedule);
            else schedule();
          } else playSeries(repeat);
        }
        return;
      }
      if (!(channel === 'bgm' || channel === 'ambient')) return;
      if (action === 'start' || action === 'play') this._startPersistentChannel(channel, command, reconstruct);
      else if (action === 'stop') this._stopPersistentChannel(channel, reconstruct ? 0 : Math.max(0, asNumber(command.fadeOut ?? command.fade, 0)));
      else if (action === 'volume') this._volumePersistentChannel(channel, command);
      else if (action === 'duck' && !reconstruct) this._duckPersistentChannel(channel, command);
    }

    _applySceneAudio(scene, reconstruct = false) {
      if (!Array.isArray(scene?.audio)) return;
      scene.audio.forEach((command) => this._applyAudioCommand(command, reconstruct));
    }

    _effectDelayMs(scene) {
      return clamp(asNumber(scene?.presentation?.effectTiming?.delay, 0), 0, 30) * 1000;
    }

    _queueInitialOneShots(scene) {
      if (!Array.isArray(scene?.audio)) return;
      scene.audio.forEach((command) => {
        if (command?.channel === 'oneshot' && (command.action === 'play' || command.action === 'start')) {
          this._queueAudio(() => this._applyAudioCommand(command, false));
        }
      });
    }

    _stopOneShots() {
      this.oneshots.forEach((audio) => {
        try { audio.pause(); } catch (_) {}
        audio.__spInUse = false;
        audio.loop = false;
      });
      this.oneshots.clear();
    }

    _derivePersistentAudioState(index) {
      const result = { bgm: null, ambient: null };
      if (!this.document) return result;
      for (let i = 0; i <= index; i += 1) {
        const commands = this._simultaneousBounds(i).start===i?this.document.scenes[i]?.audio:null;
        if (!Array.isArray(commands)) continue;
        for (const cmd of commands) {
          if (!(cmd?.channel === 'bgm' || cmd?.channel === 'ambient')) continue;
          const ch = cmd.channel;
          if (cmd.action === 'start' || cmd.action === 'play') {
            result[ch] = {
              sourceCommand: cmd,
              src: cmd.src,
              volume: clamp(asNumber(cmd.volume, 1), 0, 1),
              loop: cmd.loop !== false,
              startAt: Math.max(0, asNumber(cmd.startAt, 0)),
              stopAt: cmd.stopAt == null ? null : Math.max(0, asNumber(cmd.stopAt, 0)),
              fadeOut: Math.max(0, asNumber(cmd.fadeOut, 0)),
              restart: true
            };
          } else if (cmd.action === 'stop') result[ch] = null;
          else if (cmd.action === 'volume' && result[ch]) result[ch].volume = clamp(asNumber(cmd.volume, result[ch].volume), 0, 1);
          // duck is transient and deliberately not part of reconstructed state.
        }
      }
      return result;
    }

    _restoreAudioForIndex(index, mode = 'restore') {
      this._clearAudioTimers();
      this._stopOneShots();
      const desired = this._derivePersistentAudioState(index);

      // BGM: 続いていた時間
      // When landing in History, keep time if the same BGM is valid there.
      const bgm = desired.bgm;
      const cue = bgm?.sourceCommand;
      const finishedInPast = this._audioRenderMode === 'history' && cue?.loop === false &&
        cue.replayAfterEndInPast === false && this._finishedBgmCues.has(cue);
      if (!bgm || finishedInPast) this._stopPersistentChannel('bgm', 0);
      else this._startPersistentChannel('bgm', bgm, true, false);

      // Ambient: その時そこにあった音
      // History is a state restoration, not a continuous timeline. Restore the
      // Ambient that was active at that Scene and restart it from its configured
      // startAt so rain / room tone / machinery / drones / any sustained asset
      // behaves as the sound of that place/state rather than elapsed time.
      const ambient = desired.ambient;
      if (!ambient) this._stopPersistentChannel('ambient', 0);
      else this._startPersistentChannel('ambient', ambient, true, mode === 'history');
    }

    _stopAllAudio(resetPending = true) {
      this._clearAudioTimers();
      if (this._iosStableMediaBank) {
        this._iosAudioBank?.forEach((entry) => this._silenceIOSBankEntry(entry, true));
        this._iosPersistentEntry = { bgm:null, ambient:null };
        this.audioState = { bgm:null, ambient:null };
      }
      ['bgm', 'ambient'].forEach((channel) => this._stopPersistentChannel(channel, 0));
      Array.from(this._bufferOneShots || []).forEach((rec) => { try { rec.source.stop(); } catch (_) {} });
      if (this._bufferOneShots) this._bufferOneShots.clear();
      this.oneshots.forEach((audio) => {
        try { audio.pause(); } catch (_) {}
        audio.__spInUse = false;
        audio.loop = false;
      });
      this.oneshots.clear();
      (this.oneshotPool || []).forEach((audio) => {
        try { audio.pause(); } catch (_) {}
        audio.__spPrimeToken = (audio.__spPrimeToken || 0) + 1;
        audio.__spPriming = false;
        audio.__spInUse = false;
        audio.loop = false;
      });
      if (resetPending) this.audioPending.length = 0;
    }

    // Graceful shell/cover exit. Public Player calls this before replacing or
    // hiding Core; previously that API did not exist, so audio stayed at full
    // volume until destroy() and ended with an audible hard cut.
    fadeOutAudio(duration = 700) {
      const ms = Math.max(0, asNumber(duration, 700));
      this._clearAudioTimers();

      if (this._iosStableMediaBank) {
        this._iosAudioBank?.forEach((entry) => {
          if (!entry?.active || !entry.audio || entry.audio.muted) return;
          this._setIOSBankEntryVolume(entry, 0, ms, () => this._silenceIOSBankEntry(entry, false));
        });
        return true;
      }

      ['bgm', 'ambient'].forEach((channel) => {
        const buffered = this._bufferPersistent?.[channel];
        if (buffered) {
          this._fadeBufferGain(buffered.gain, 0, ms);
          this._audioTimeout(() => this._stopBufferedPersistent(channel, 0), ms + 20);
          return;
        }
        const audio = this.audioEls[channel];
        if (!audio || audio.paused) return;
        const key = `exit:${channel}`;
        this._fadeVolume(audio, 0, ms, key, () => {
          try { audio.pause(); } catch (_) {}
          this.audioState[channel] = null;
        });
      });

      Array.from(this._bufferOneShots || []).forEach((rec) => {
        this._fadeBufferGain(rec.gain, 0, ms);
        this._audioTimeout(() => { try { rec.source.stop(); } catch (_) {} }, ms + 20);
      });
      Array.from(this.oneshots).forEach((audio, i) => {
        if (!audio || audio.paused) return;
        const key = `exit:oneshot:${i}:${Date.now()}`;
        this._fadeVolume(audio, 0, ms, key, () => {
          try { audio.pause(); } catch (_) {}
          this.oneshots.delete(audio);
        });
      });

      if (!ms) this.audioPending.length = 0;
      emit(this.host, 'sceneplayer:audiofadeout', { duration: ms });
      return ms;
    }

    _clearPresentationTimers() {
      this.presentationTimers.forEach((timer) => clearTimeout(timer));
      this.presentationTimers.length = 0;
    }

    _clearBackgroundTimers() {
      this.backgroundTimers.forEach((timer) => clearTimeout(timer));
      this.backgroundTimers.length = 0;
    }

    _backgroundTimeout(fn, delay) {
      const timer = setTimeout(() => {
        const i = this.backgroundTimers.indexOf(timer);
        if (i >= 0) this.backgroundTimers.splice(i, 1);
        fn();
      }, Math.max(0, delay));
      this.backgroundTimers.push(timer);
      return timer;
    }

    _stopTyping(complete = false) {
      const state = this.typingState;
      if (!state) return false;
      clearInterval(state.timer);
      if (complete && state.node?.isConnected) {
        if(state.complete)state.complete();else state.node.textContent = state.text;
        state.node.classList.remove('is-typing');
      }
      state.cleanup?.();
      this.typingState = null;
      return true;
    }

    _resetPresentationRuntime(keepParticles=false) {
      if(!keepParticles){this._stopSceneParticles();this._stopSceneEnvironment();this._stopSceneProjectile();}
      if(this._spAdditionalImages){for(const timer of this._spAdditionalImages._effectTimers||[])clearTimeout(timer);this._spAdditionalImages.remove();this._spAdditionalImages=null;}
      this._clearPresentationTimers();
      this._stopTyping(false);
    }

    _resetChatReadRuntime() {
      // Read receipts persist while the reader stays in the same reading session
      // (including PAST), but a new read/preview must start from unread again.
      for (const timer of this.chatReadTimers.values()) clearTimeout(timer);
      this.chatReadTimers.clear();
      this.chatReadStartedAt.clear();
      for (const timer of this.messageStateTimers.values()) clearTimeout(timer);
      this.messageStateTimers.clear();
      this.messageStateStartedAt.clear();
      this.chatReadSceneKeys = new WeakMap();
      this.chatReadSceneKeySeq = 0;
    }

    _resetBackgroundRuntime() {
      this._clearBackgroundTimers();
      this.els?.bgFlash?.classList.remove('is-active');
      this.host?.classList.remove('sp-bg-glitching');
    }

    _presentationTimeout(fn, delay) {
      const timer = setTimeout(() => {
        const i = this.presentationTimers.indexOf(timer);
        if (i >= 0) this.presentationTimers.splice(i, 1);
        fn();
      }, Math.max(0, delay));
      this.presentationTimers.push(timer);
      return timer;
    }

    _chatIconSource(presentation = {}) {
      return presentation.chat?.icon || ahakoAvatarSrc(presentation.chat?.iconPreset) || '';
    }

    _warmChatIcon(src) {
      if (!src) return null;
      if (!this._chatIconCache) this._chatIconCache = new Map();
      let image = this._chatIconCache.get(src);
      if (!image) {
        image = document.createElement('img');
        image.alt = '';
        image.loading = 'eager';
        image.fetchPriority = 'low';
        image.decoding = 'async';
        // Icons are requested after the cover/first Scene background has started,
        // so several speaker images cannot compete with the large background.
        image.src = src;
        this._chatIconCache.set(src, image);
        if (typeof image.decode === 'function') image.decode().catch(() => {});
      }
      const pending = this._pendingChatIconImages?.get(src);
      if (pending) {
        pending.forEach((target) => { target.src = src; });
        this._pendingChatIconImages.delete(src);
      }
      return image;
    }

    _preloadChatIcons() {
      const sources = new Set();
      for (const scene of this.document?.scenes || []) {
        if (scene.presentation?.view !== 'chat') continue;
        const src = this._chatIconSource(scene.presentation);
        if (src) sources.add(src);
      }
      // Retain only this document's unique avatars; repeated Studio loads must
      // not accumulate decoded images from previous works or edited speakers.
      if (this._chatIconCache) {
        for (const src of this._chatIconCache.keys()) {
          if (!sources.has(src)) this._chatIconCache.delete(src);
        }
      }
      if (this._pendingChatIconImages) {
        for (const src of this._pendingChatIconImages.keys()) {
          if (!sources.has(src)) this._pendingChatIconImages.delete(src);
        }
      }
      sources.forEach((src) => this._warmChatIcon(src));
    }

    _chatIconImage(src) {
      if (!src) return null;
      const cached = this._chatIconCache?.get(src);
      const image = document.createElement('img');
      image.alt = '';
      image.loading = 'eager';
      image.fetchPriority = 'low';
      image.decoding = 'async';
      if (cached) {
        image.src = src;
      } else {
        if (!this._pendingChatIconImages) this._pendingChatIconImages = new Map();
        if (!this._pendingChatIconImages.has(src)) this._pendingChatIconImages.set(src, new Set());
        this._pendingChatIconImages.get(src).add(image);
      }
      return image;
    }

    load(doc, options = {}) {
      if (this.destroyed) throw new Error('ScenePlayerCore has been destroyed.');
      this.stopAuto();
      this._resetPresentationRuntime();
      this._resetChatReadRuntime();
      this._resetBackgroundRuntime();
      this._stopAllAudio(true);
      this._endingAudioStarted = false;

      // Documents can be repeatedly previewed/edited in the same Studio session.
      // Persistent media elements may retain an irreversible Web Audio routing
      // history from the previous document, so begin each load with clean
      // transport elements while preserving the AudioContext itself.
      ['bgm','ambient'].forEach((channel) => {
        const oldAudio = this.audioEls[channel];
        if (this.audioSourceNodes.has(oldAudio) || oldAudio?.__spNativeOnly) {
          this._disposeAudioElement(oldAudio);
          this.audioEls[channel] = this._createAudioElement(channel);
        }
      });

      this.audioPlaybackArmed = false;
      this.playbackTimelineStartedAt = 0;
      this.host?.querySelector?.('[data-ah-audio-test]')?.remove();
      this._ahLines=[];
      this.document = assertSceneDocument(doc);

      // iOS: build a source-stable native-media bank now. Actual play() calls
      // happen together in the trusted START gesture in _beginFromCover().
      if (this._iosStableMediaBank) this._prepareIOSMediaBank();

      // Preload Ending SE only. Playback waits for the final trusted press.
      try {
        this.endingAudio.pause();
        this.endingAudio.removeAttribute('src');
        const endingCommand = (Array.isArray(this.document?.ending?.audio) ? this.document.ending.audio : [])
          .find((command) => command?.channel === 'oneshot' && command?.src && ['play','start'].includes(command.action || 'play'));
        if (endingCommand?.src) {
          const endingSrc = this._resolveCoreAudioSrc(endingCommand.src);
          this.endingAudio.__spPrimed = false;
          this.endingAudio.__spLoadedSrc = endingSrc;
          this.endingAudio.src = endingSrc;
          this.endingAudio.preload = 'auto';
          this.endingAudio.loop = true;
          this.endingAudio.muted = true;
          try { this.endingAudio.load(); } catch (_) {}
        }
      } catch (_) {}

      this._backgroundStateCache = [];
      this._backgroundStateCacheDocument = this.document;

      // Scene Format v1: author-level navigation policy.
      // Constructor options remain the fallback for older documents.
      const authorAllowPrevious = doc.player?.navigation?.allowPrevious;
      if (typeof authorAllowPrevious === 'boolean') this.options.allowPrevious = authorAllowPrevious;
      this.els.prev.hidden = !this.options.allowPrevious;
      this.host.classList.toggle('sp-no-previous', !this.options.allowPrevious);

      this.index = clamp(asNumber(options.startAt, this.options.startAt), 0, doc.scenes.length - 1);
      this.maxVisitedIndex = this.index;
      this.historyOpen = false;
      this.els.history.hidden = true;
      this.host.classList.remove('sp-history-open');
      this.ended = false;

      this.host.dataset.theme = doc.theme;
      this.host.dataset.font = doc.appearance?.typography?.fontFamily || 'serif';
      this.host.dataset.cinemaTone = doc.theme === 'cinema' ? (doc.appearance?.cinemaTone === 'light' ? 'light' : 'dark') : '';
      this.host.dataset.language = doc.language || '';
      this.host.dataset.languages = Array.isArray(doc.languages) ? doc.languages.join(' ') : '';
      this.host.dataset.preset = doc.preset || '';
      this.host.setAttribute('lang', doc.language || 'und');
      this.host.setAttribute('dir', doc.direction || 'auto');
      this.els.title.textContent = doc.title || '';
      this.els.author.textContent = doc.author || '';
      this.els.total.textContent = String(doc.scenes.length);
      this.refreshDocumentChrome({document:doc});
      const authoredEndingLabel=String(doc.ending?.label || doc.ending?.title || '').trim();
      this.els.endingTitle.textContent = authoredEndingLabel || this._uiText('player.ending.title');
      const endingFamilies={serif:'var(--sp-font-serif)',sans:'var(--sp-font-sans)',mono:'var(--sp-font-mono)'};
      this.els.endingTitle.style.setProperty('font-family', endingFamilies[doc.ending?.fontFamily]||endingFamilies.serif, 'important');
      this.els.endingText.textContent = '';
      const endingLinks=Array.isArray(doc.ending?.links)?doc.ending.links:[];
      const endingHasPositions=endingLinks.some(x=>x?.position==='left'||x?.position==='right');
      const left=endingHasPositions?(endingLinks.find(x=>x?.position==='left')||null):(endingLinks[0]||null);
      const right=endingHasPositions?(endingLinks.find(x=>x?.position==='right')||null):(endingLinks.length>1?endingLinks[1]:null);
      const applyEndingSlot=(button,item)=>{if(!button)return;const label=String(item?.label||item?.title||'').trim();const kicker=String(item?.kicker||'').trim();button.hidden=!label;const s=button.querySelector('small'),b=button.querySelector('strong');if(s){s.textContent=kicker;s.hidden=!kicker;}if(b)b.textContent=label;button.dataset.previewUrl=String(item?.url||item?.href||'').trim();};
      applyEndingSlot(this.els.endingLeft,left); applyEndingSlot(this.els.endingRight,right);
      this.els.ending.hidden = true;
      this.backgroundState = null;
      this.backgroundLayerIndex = 0;
      this.backgroundMotionEpoch = 0;
      this._resetBackgroundLayers();
      // Studio loads Scene 1 underneath the cover for layout/background,
      // but Cover is not a Scene and must not execute Scene audio.
      this._audioRenderMode = 'cover';

      this._render();
      this.showCover();
      // Let the first Scene/cover background request enter the network queue
      // before warming unique chat avatars during the cover pause.
      if (this._chatIconPreloadTimer) clearTimeout(this._chatIconPreloadTimer);
      this._chatIconPreloadTimer = setTimeout(() => {
        this._chatIconPreloadTimer = 0;
        if (!this.destroyed && this.document === doc) this._preloadChatIcons();
      }, 180);
      emit(this.host, 'sceneplayer:load', { document: doc, index: this.index });
      return this;
    }

    refreshDocumentChrome(options = {}) {
      const nextDocument = options.document || null;
      if (nextDocument) this.document = nextDocument;
      const doc = this.document;
      if (!doc) return false;

      const families = {
        serif: 'var(--sp-font-serif)',
        sans: 'var(--sp-font-sans)',
        mono: 'var(--sp-font-mono)'
      };
      const coverFamily = families[doc.cover?.fontFamily] || families.serif;
      this.els.cover.dataset.startTrigger='tap';
      const endingFamily = families[doc.ending?.fontFamily] || families.serif;
      this.host.style.setProperty('--sp-cover-font', coverFamily);

      const canonicalTitle = String(doc.title || '').trim()==='Untitled' ? '' : String(doc.title || '');
      if (this.els.title) this.els.title.textContent = canonicalTitle;
      if (this.els.author) this.els.author.textContent = doc.author || '';

      const logoSrc = String(doc.cover?.logo?.src || '').trim();
      if (this.els.coverLogo) {
        this.els.coverLogo.src = logoSrc;
        this.els.coverLogo.hidden = !logoSrc;
      }
      const coverText = doc.cover?.text || {}; // legacy read-only fallback
      const visibility = doc.cover?.visibility || {};
      const canonicalValue = (key, fallback='') => {
        const clean=String(fallback??'');
        if(clean.trim() && !(key==='title' && clean.trim()==='Untitled')) return clean;
        return Object.prototype.hasOwnProperty.call(coverText,key) ? String(coverText[key] ?? '') : '';
      };
      const coverVisible = (key,value) => {
        if(Object.prototype.hasOwnProperty.call(visibility,key)) return visibility[key]!==false && Boolean(String(value||'').trim());
        if(Object.prototype.hasOwnProperty.call(coverText,key) && String(coverText[key]??'')==='') return false;
        return Boolean(String(value||'').trim());
      };
      if (this.els.coverTitle) { const title=canonicalValue('title',doc.title||''); this.els.coverTitle.textContent=title; this.els.coverTitle.hidden=Boolean(logoSrc)||!coverVisible('title',title); }
      if (this.els.coverAuthor) { const author=canonicalValue('author',doc.author||''); this.els.coverAuthor.textContent=author; this.els.coverAuthor.hidden=!coverVisible('author',author); }
      if (this.els.coverSubtitle) { const subtitle=canonicalValue('subtitle',doc.metadata?.subtitle||doc.subtitle||''); this.els.coverSubtitle.textContent=subtitle; this.els.coverSubtitle.hidden=!coverVisible('subtitle',subtitle); }
      if (this.els.coverEpisode) { const episode=canonicalValue('episode',doc.metadata?.episode||doc.episode||''); this.els.coverEpisode.textContent=episode; this.els.coverEpisode.hidden=!coverVisible('episode',episode); }
      if (this.els.coverEpisodeTitle) { const episodeTitle=canonicalValue('episodeTitle',doc.metadata?.episodeTitle||doc.episodeTitle||''); this.els.coverEpisodeTitle.textContent=episodeTitle; this.els.coverEpisodeTitle.hidden=!coverVisible('episodeTitle',episodeTitle); }

      const coverStyles = doc.cover?.styles || {};
      const coverStyleMap = [
        [this.els.coverTitle,'title'],
        [this.els.coverSubtitle,'subtitle'],
        [this.els.coverAuthor,'author'],
        [this.els.coverEpisode,'episode'],
        [this.els.coverEpisodeTitle,'episodeTitle']
      ];
      const coverSizeScale = { small:.78, normal:1, large:1.28, xl:1.6, xxl:2.05, fullscreen:2.65, giant:3.25, breakout:4.0 };
      const coverFontMap = {
        serif:'var(--sp-font-serif)',
        sans:'var(--sp-font-sans)',
        mono:'var(--sp-font-mono)'
      };
      for (const [el,key] of coverStyleMap) {
        if (!el) continue;
        const st = coverStyles[key] || {};
        el.style.removeProperty('color');
        el.style.removeProperty('font-size');
        el.style.removeProperty('font-family');
        // Resolve size from this field's native CSS size. Do this only after
        // removing the prior inline value, otherwise repeated refreshes compound.
        const baseSize=parseFloat(getComputedStyle(el).fontSize)||16;
        if (st.color) el.style.setProperty('color',String(st.color),'important');
        if (st.size && st.size !== 'auto') {
          const rawSize=st.size;
          const numericSize=typeof rawSize==='number'?Number(rawSize):(/^\d+(?:\.\d+)?(?:px)?$/i.test(String(rawSize).trim())?parseFloat(String(rawSize)):NaN);
          const resolved=Number.isFinite(numericSize)
            ? numericSize
            : baseSize*(coverSizeScale[String(rawSize)]||1);
          if(Number.isFinite(resolved))el.style.setProperty('font-size',`${resolved}px`,'important');
        }
        if (st.fontFamily && st.fontFamily !== 'inherit') {
          const fam=coverFontMap[st.fontFamily];
          if (fam) el.style.setProperty('font-family',fam,'important');
        }
      }

      const authoredEndingLabel = String(doc.ending?.label || doc.ending?.title || '').trim();
      if (this.els.endingTitle) {
        this.els.endingTitle.textContent = authoredEndingLabel || this._uiText('player.ending.title');
        this.els.endingTitle.style.setProperty('font-family', endingFamily, 'important');
        const endingStyle=doc.ending?.style||{};
        const sizeMap={small:'clamp(15px,3.5vw,22px)',normal:'clamp(18px,4.6vw,30px)',large:'clamp(24px,6.2vw,42px)',xl:'clamp(30px,8vw,56px)',xxl:'clamp(38px,10vw,72px)',fullscreen:'clamp(48px,13vw,96px)',giant:'clamp(60px,16vw,120px)',breakout:'clamp(72px,20vw,160px)'};
        const fontMap={serif:'var(--sp-font-serif)',sans:'var(--sp-font-sans)',mono:'var(--sp-font-mono)'};
        this.els.endingTitle.style.removeProperty('color');
        this.els.endingTitle.style.removeProperty('font-size');
        if(endingStyle.color)this.els.endingTitle.style.setProperty('color',String(endingStyle.color),'important');
        if(endingStyle.size&&endingStyle.size!=='auto'){
          const rawSize=endingStyle.size;const numericSize=typeof rawSize==='number'?Number(rawSize):(/^\d+(?:\.\d+)?(?:px)?$/i.test(String(rawSize).trim())?parseFloat(String(rawSize)):NaN);const size=Number.isFinite(numericSize)?`${numericSize}px`:sizeMap[String(rawSize)];
          if(size)this.els.endingTitle.style.setProperty('font-size',size,'important');
        }
        if(endingStyle.fontFamily&&endingStyle.fontFamily!=='inherit'){
          const fam=fontMap[endingStyle.fontFamily];
          if(fam)this.els.endingTitle.style.setProperty('font-family',fam,'important');
        }
      }
      const endingLinks = Array.isArray(doc.ending?.links) ? doc.ending.links : [];
      const hasPositions = endingLinks.some((x) => x?.position === 'left' || x?.position === 'right');
      const left = hasPositions ? (endingLinks.find((x) => x?.position === 'left') || null) : (endingLinks[0] || null);
      const right = hasPositions ? (endingLinks.find((x) => x?.position === 'right') || null) : (endingLinks.length > 1 ? endingLinks[1] : null);
      const applySlot = (button, item) => {
        if (!button) return;
        const label = String(item?.label || item?.title || '').trim();
        const kicker = String(item?.kicker || '').trim();
        button.hidden = !label;
        const small = button.querySelector('small');
        const strong = button.querySelector('strong');
        if (small) { small.textContent = kicker; small.hidden = !kicker; }
        if (strong) strong.textContent = label;
        button.dataset.previewUrl = String(item?.url || item?.href || '').trim();
      };
      applySlot(this.els.endingLeft, left);
      applySlot(this.els.endingRight, right);
      return true;
    }

    get currentScene() {
      return this.document?.scenes?.[this.index] || null;
    }

    get progress() {
      if (!this.document) return 0;
      return (this.index + 1) / this.document.scenes.length;
    }

    _openCurrentMailBeforeAdvance() {
      const scene = this.currentScene;
      const presentation = scene?.presentation || {};
      if (presentation.view !== 'web-mail') return false;
      const mail = presentation.webMail || {};
      if (mail.folder === 'draft') return false;
      const activeScene = this.els?.stage?.querySelector?.('.sp-scene.is-active');
      const card = activeScene?.querySelector?.('.sp-web-mail-card');
      if (!card || card.classList.contains('is-open')) return false;
      card.classList.add('is-open');
      return true;
    }

    next() {
      if (!this.document || this.ended) return false;
      // Web Mail v0.3: the first advance action opens the current mail instead
      // of skipping straight to the next Scene. Drafts are authored as already
      // open. Once opened, the next tap/Enter/swipe/auto advance behaves normally.
      if (this._openCurrentMailBeforeAdvance()) {
        if (this._stopTyping(true)) {
          emit(this.host, 'sceneplayer:typingend', { index: this.index, scene: this.currentScene, skipped: true });
        }
        this._scheduleAuto();
        return true;
      }
      if (this._stopTyping(true)) {
        emit(this.host, 'sceneplayer:typingend', { index: this.index, scene: this.currentScene, skipped: true });
        this._scheduleAuto();
        return true;
      }
      this._clearAutoTimer();

      // The current Scene's entrance belongs only to its arrival.
      // If the reader advances before the animation naturally ends,
      // finish it NOW before moving that Scene into the past stack.
      this._finishVisibleEntranceEffects();
      this._clearPresentationTimers();

      if (this.index < this.document.scenes.length - 1) {
        this.index += 1;
        this.maxVisitedIndex = Math.max(this.maxVisitedIndex, this.index);
        this._audioRenderMode = 'advance';
        this._render();
        emit(this.host, 'sceneplayer:scenechange', { index: this.index, scene: this.currentScene, direction: 'next' });
        return true;
      }

      if (this.options.endOnNextAction) this.finish();
      else this.finish();
      return false;
    }


    previous() {
      // Kept for API compatibility. "Previous" now means entering History,
      // not stepping backward one Scene.
      return this.openHistory();
    }

    openHistory(options = {}) {
      if (!this.document || !this.options.allowPrevious || (!this.options.historyAllScenes && this.maxVisitedIndex <= 0)) return false;
      this.stopAuto();
      this._clearPresentationTimers();
      this.historyOpen = true;
      this.host.classList.add('sp-history-open');
      this._historyHorizontal = this.currentScene?.presentation?.text?.writingMode === 'vertical-rl'
        && !this._hasCredits(this.currentScene?.presentation);
      // iOS WebKit can run out of compositor memory when a long vertical-reading
      // PAST turns every visited card into a perspective/blur layer. Keep a URL
      // escape hatch so the previous rendering remains available for comparison.
      let useLegacyHistory=false;
      try{useLegacyHistory=new URLSearchParams(global.location?.search||'').get('pastLegacy')==='1';}catch(_){}
      this.els.history.classList.toggle('sp-history-ios-lite',this._historyHorizontal&&this._isIOSWebKit()&&!useLegacyHistory);
      this.els.history.classList.toggle('is-horizontal', this._historyHorizontal);
      this._historyAutoCenter = true;
      const help = this.els.history.querySelector('.sp-history-help');
      if (help) help.textContent = this._historyHorizontal ? '左右にスワイプして過去Sceneへ' : '過去Sceneをスクロール';
      this.els.history.hidden = false;
      this._renderHistory();

      requestAnimationFrame(() => {
        if (!this.historyOpen || this.destroyed) return;
        this._centerHistoryOnCurrent();
        const scroll = this.els.historyScroll;
        {

          // A pull gesture should feel like grabbing the drum and moving into the past.
          // Give it a small initial offset while preserving native momentum afterwards.
          const drag = Math.abs(asNumber(options.dragDistance, 0));
          const wheel = Math.abs(asNumber(options.wheelDelta, 0));
          if (drag > 0 || wheel > 0) {
            const axis = this._historyHorizontal ? 'scrollLeft' : 'scrollTop';
            const direction = this._historyHorizontal ? 1 : -1;
            scroll[axis] = Math.max(0, scroll[axis] + direction * clamp((drag || wheel) * 0.7, 18, 110));
          }
        }
        this._updateHistoryDepth();
      });

      emit(this.host, 'sceneplayer:historyopen', {
        index: this.index,
        maxVisitedIndex: this.maxVisitedIndex
      });
      return true;
    }

    closeHistory(options = {}) {
      if (!this.historyOpen) return false;
      this.historyOpen = false;
      this.host.classList.remove('sp-history-open');
      this.els.history.hidden = true;
      // Hidden history can retain decoded images and a long document's DOM.
      this.els.historyList.replaceChildren();
      this.historyMetrics = null;
      this.historyDepthItems.clear();
      if (this.historyScrollRaf) cancelAnimationFrame(this.historyScrollRaf);
      this.historyScrollRaf = 0;
      if (!options.keepVisualState) this.els.stage.focus({ preventScroll: true });
      emit(this.host, 'sceneplayer:historyclose', {
        index: this.index,
        maxVisitedIndex: this.maxVisitedIndex
      });
      return true;
    }


    _boardReplyLabel(meta){
      const v=String(meta?.replyTo||'').trim().replace(/^(?:>>|＞＞)\s*/, '');
      return v?`>>${v}`:'';
    }

    _boardAnchorUsesHover(){
      try{return !!window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches;}catch(_){return false;}
    }

    _cancelBoardAnchorPopupClose(){
      if(this._boardAnchorCloseTimer){clearTimeout(this._boardAnchorCloseTimer);this._boardAnchorCloseTimer=null;}
    }

    _scheduleBoardAnchorPopupClose(delay=180){
      this._cancelBoardAnchorPopupClose();
      this._boardAnchorCloseTimer=setTimeout(()=>{
        document.querySelector?.('.sp-board-anchor-overlay')?.remove();
        this._boardAnchorCloseTimer=null;
      },delay);
    }

    _bindBoardAnchor(el, sourceScene, meta){
      if(!el)return;
      const open=e=>this._showBoardAnchorPopup(sourceScene,meta,e,{hover:this._boardAnchorUsesHover()});
      // Anchor gestures must never bubble into the Player's scene-advance gesture.
      ['pointerdown','mousedown','touchstart'].forEach(type=>el.addEventListener(type,e=>e.stopPropagation(),{passive:true}));
      if(this._boardAnchorUsesHover()){
        el.addEventListener('mouseenter',e=>{this._cancelBoardAnchorPopupClose();open(e);});
        el.addEventListener('mouseleave',()=>this._scheduleBoardAnchorPopupClose());
        el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();});
      }else{
        el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const existing=document.querySelector?.('.sp-board-anchor-overlay');if(existing){existing.remove();return;}open(e);});
      }
      el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();open(e);}});
    }

    _showBoardAnchorPopup(sourceScene, meta, event, options={}){
      event?.preventDefault?.();event?.stopPropagation?.();this._cancelBoardAnchorPopupClose();
      const raw=String(meta?.replyTo||'').trim().replace(/^(?:>>|＞＞)\s*/, '');
      if(!raw)return;
      const threadId=String(meta?.replyThreadId||meta?.threadId||'');
      const scenes=this.document?.scenes||[];
      const sourceIndex=Math.max(0,scenes.indexOf(sourceScene));
      const matches=[];
      scenes.forEach((sc,i)=>{const p=sc?.presentation||{},b=p.webBoard||{};if(p.view==='web-board'&&String(b.threadId||'')===threadId&&String(b.number??'')===raw)matches.push({sc,i,b,p});});
      let hit=[...matches].reverse().find(x=>x.i<sourceIndex)||matches[0]||null;
      let overlay=document.querySelector?.('.sp-board-anchor-overlay');
      if(overlay)overlay.remove();
      overlay=document.createElement('div');overlay.className='sp-board-anchor-overlay';if(options.hover)overlay.classList.add('is-hover');
      const boardTheme=String(this.document?.theme||'light');const cinemaTone=String(this.document?.appearance?.cinemaTone||'dark');overlay.dataset.boardTone=(boardTheme==='dark'||(boardTheme==='cinema'&&cinemaTone!=='light'))?'dark':'light';
      const card=document.createElement('div');card.className='sp-board-anchor-popup';
      const close=document.createElement('button');close.type='button';close.className='sp-board-anchor-close';close.textContent='×';close.addEventListener('click',e=>{e.stopPropagation();overlay.remove();});
      card.appendChild(close);
      if(!hit){const missing=document.createElement('div');missing.className='sp-board-anchor-missing';missing.textContent=`>>${raw} は見つかりません`;card.appendChild(missing);}
      else{
        const head=document.createElement('div');head.className='sp-board-anchor-head';
        const name=String(hit.b.name||hit.sc.subText||'名無しさん'),email=String(hit.b.email||''),date=this._logTimeText(hit.sc,hit.p),uid=String(hit.b.userId||'');
        head.textContent=`${hit.b.number??raw} 名前：${name}${email?` [${email}]`:''}${date?` ${date}`:''}${uid?` ID:${uid}`:''}`;
        const body=document.createElement('div');body.className='sp-board-anchor-body';body.textContent=String(hit.sc.text||'');
        card.append(head,body);
      }
      overlay.appendChild(card);
      overlay.addEventListener('click',e=>{e.stopPropagation();if(e.target===overlay)overlay.remove();});
      document.body.appendChild(overlay);
    }

    _historyItemCenter(item) {
      const horizontal = this._historyHorizontal;
      let center = (horizontal ? item.offsetWidth : item.offsetHeight) / 2;
      // All values are layout pixels, even inside Studio's scaled preview.
      for (let node = item; node && node !== this.els.historyScroll; node = node.offsetParent) {
        center += horizontal ? node.offsetLeft : node.offsetTop;
      }
      return center;
    }

    _centerHistoryOnCurrent() {
      if (!this.historyOpen || this.destroyed) return;
      const historyIndex=this.options.historyAllScenes?this.index:this._simultaneousBounds().start;
      const item = this.els.historyList.querySelector(`.sp-history-item[data-index="${historyIndex}"]`);
      if (!item) return;
      const scroll = this.els.historyScroll;
      const horizontal = this._historyHorizontal;
      scroll[horizontal ? 'scrollTop' : 'scrollLeft'] = 0;
      scroll[horizontal ? 'scrollLeft' : 'scrollTop'] = Math.max(0,
        this._historyItemCenter(item) - (horizontal ? scroll.clientWidth : scroll.clientHeight) / 2);
      this.historyMetrics = null;
    }

    _renderHistory() {
      if (!this.document) return;
      const fragment = document.createDocumentFragment();
      this.els.historyList.innerHTML = '';

      const historyLastIndex = this.options.historyAllScenes ? this.document.scenes.length - 1 : this.maxVisitedIndex;
      const historyUnits=this._simultaneousUnits();
      const groupedHistory=!this.options.historyAllScenes && historyUnits.some(unit=>unit.id);
      for (let i = 0; i <= historyLastIndex; i += 1) {
        const group=this._simultaneousBounds(i);
        if(groupedHistory && i!==group.start)continue;
        const scene = this.document.scenes[i];
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'sp-history-item';
        item.dataset.index = String(i);
        item.dataset.sceneId = scene.id;
        if (i === this.index || (groupedHistory && this.index>=group.start && this.index<=group.end)) item.classList.add('is-current');

        const num = document.createElement('span');
        num.className = 'sp-history-number';
        num.textContent = groupedHistory ? `${historyUnits.findIndex(unit=>unit.start===i)+1} / ${historyUnits.length}` : `${i + 1} / ${this.document.scenes.length}`;

        const body = document.createElement('span');
        body.className = 'sp-history-body';

        if(groupedHistory && group.id){
          this._simultaneousHistoryCard(item,body,group);
          item.append(num,body);fragment.appendChild(item);continue;
        }
        const historyPresentation = scene.presentation || {};
        if(this._hasCredits(historyPresentation)){body.appendChild(this._creditsNode(scene,historyPresentation,false));item.append(num,body);fragment.appendChild(item);continue;}
        if (historyPresentation.view === 'web-qa') {
          item.classList.add('sp-history-web-qa');const q=historyPresentation.webQA||{},a=q.answer||{},qaIndex=(this.document?.scenes||[]).indexOf(scene);let kind=q.kind||'legacy-answer';
          let qScene=scene,qPresentation=historyPresentation,qData=q;
          if(kind==='answer'&&q.qaId){for(let j=qaIndex-1;j>=0;j--){const cand=this.document?.scenes?.[j],cp=cand?.presentation||{},cq=cp.webQA||{};if(cp.view!=='web-qa')break;if(cq.qaId===q.qaId&&cq.kind==='question'){qScene=cand;qPresentation=cp;qData=cq;break;}}}
          const qu=qData.question||{},wrap=document.createElement('div');wrap.className='sp-web-qa-wrap';
          const makeQuestion=()=>{const qbox=document.createElement('div');qbox.className='sp-web-qa-question';const qt=document.createElement('div');qt.className='sp-web-qa-title';qt.textContent=qu.title||'質問';const qb=document.createElement('div');qb.className='sp-web-qa-question-body';if(kind==='question'&&qScene===scene)qb.classList.add('is-question-scene-text');qb.textContent=qData.kind==='question'?String(qScene.text||''):String(qu.body||'');const qmeta=document.createElement('div');qmeta.className='sp-web-qa-question-meta';const qav=document.createElement('span');qav.className='sp-web-qa-icon sp-web-qa-question-icon';const qsrc=ahakoAvatarSrc(qu.iconPreset);if(qsrc){const qi=document.createElement('img');qi.src=qsrc;qi.alt='';qav.appendChild(qi);}else qav.textContent=String(qu.name||'質').trim().slice(0,1)||'質';const qname=document.createElement('span');qname.textContent=qu.name||'質問者';qmeta.append(qav,qname);qbox.append(qt,qb,qmeta);return qbox;};
          const makeAnswer=()=>{const ans=document.createElement('div');ans.className='sp-web-qa-answer';if(a.best)ans.classList.add('is-best');const badge=document.createElement('div');badge.className='sp-web-qa-answer-label';badge.textContent=a.best?'🏆 ベストアンサー':'回答';const tx=document.createElement('div');tx.className='sp-web-qa-answer-text';tx.textContent=a.deleted?'この回答は削除されました':String(scene.text||'');const meta=document.createElement('div');meta.className='sp-web-qa-meta';meta.textContent=`${a.name||'回答者'}${Number(a.good)>0?'  GOOD '+Number(a.good):''}`;ans.append(badge,tx,meta);return ans;};
          if(kind==='question')wrap.appendChild(makeQuestion());else if(kind==='answer'){if(a.best)wrap.appendChild(makeQuestion());wrap.appendChild(makeAnswer());}else{const qaPrev=qaIndex>0?this.document.scenes[qaIndex-1]:null,qaFirst=!qaPrev||qaPrev?.presentation?.view!=='web-qa';if(qaFirst)wrap.appendChild(makeQuestion());wrap.appendChild(makeAnswer());}
          body.appendChild(wrap);item.append(num,body);fragment.appendChild(item);continue;
        }

        if (historyPresentation.view === 'web-notification') {
          item.classList.add('sp-history-web-notification');
          const m=historyPresentation.webNotification||{},card=document.createElement('div');card.className='sp-web-notification-card';
          const icon=document.createElement('div');icon.className='sp-web-notification-icon';const iconSrc=m.icon||ahakoAvatarSrc(m.iconPreset);if(iconSrc){const img=document.createElement('img');img.src=iconSrc;img.alt='';icon.appendChild(img);}else icon.textContent=({social:'💬',mail:'✉',system:'⚙',message:'●',other:'🔔'})[m.kind]||'🔔';
          const content=document.createElement('div');content.className='sp-web-notification-content';
          const head=document.createElement('div');head.className='sp-web-notification-head';const source=document.createElement('strong');source.textContent=m.source||'通知';head.appendChild(source);const tm=this._logTimeText(scene,historyPresentation);if(tm){const time=document.createElement('span');time.className='sp-web-notification-time';time.textContent=tm;head.appendChild(time);}
          const title=document.createElement('div');title.className='sp-web-notification-title';title.textContent=m.title||'お知らせ';
          const tx=document.createElement('div');tx.className='sp-web-notification-text';tx.textContent=String(scene.text||'');
          content.append(head,title,tx);card.append(icon,content);body.appendChild(card);item.append(num,body);fragment.appendChild(item);continue;
        } else
        if (historyPresentation.view === 'web-mail') {
          item.classList.add('sp-history-web-mail');
          const m=historyPresentation.webMail||{},wrap=document.createElement('div');
          wrap.className='sp-web-mail-card'+(m.folder==='draft'?' is-open':'');
          const summary=document.createElement('button');summary.type='button';summary.className='sp-web-mail-summary';
          const sav=document.createElement('span');sav.className='sp-web-mail-summary-avatar';const ssrc=m.icon||ahakoAvatarSrc(m.iconPreset);if(ssrc){const si=document.createElement('img');si.src=ssrc;si.alt='';sav.appendChild(si);}else sav.textContent=String(m.senderName||'差').trim().slice(0,1)||'差';
          const smain=document.createElement('span');smain.className='sp-web-mail-summary-main';const swho=document.createElement('strong');swho.textContent=(m.folder==='sent'||m.folder==='draft')?(`To: ${String(m.to||'宛先未設定')}`):(m.senderName||'差出人');const ssub=document.createElement('span');ssub.textContent=m.subject||'件名なし';smain.append(swho,ssub);
          const smeta=document.createElement('span');smeta.className='sp-web-mail-summary-meta';const stm=this._logTimeText(scene,historyPresentation);if(m.attachmentName){const clip=document.createElement('span');clip.textContent='📎';smeta.appendChild(clip);}const sstar=document.createElement('span');sstar.className='sp-web-mail-star';sstar.textContent=m.starred?'★':'☆';if(m.starred)sstar.style.color='#e5b20a';smeta.appendChild(sstar);if(stm){const stime=document.createElement('span');stime.textContent=stm;smeta.appendChild(stime);}summary.append(sav,smain,smeta);
          const detail=document.createElement('div');detail.className='sp-web-mail-detail';
          const top=document.createElement('div');top.className='sp-web-mail-top';const folder=document.createElement('span');folder.className='sp-web-mail-folder';folder.textContent=({inbox:'受信',sent:'送信済み',draft:'下書き',spam:'迷惑メール'})[m.folder]||'受信';const star=document.createElement('span');star.className='sp-web-mail-star';star.textContent=m.starred?'★':'☆';if(m.starred)star.style.color='#e5b20a';const time=document.createElement('span');time.className='sp-web-mail-time';time.textContent=stm||'';top.append(folder,star,time);
          const subject=document.createElement('div');subject.className='sp-web-mail-subject';subject.textContent=m.subject||'件名なし';
          const identity=document.createElement('div');identity.className='sp-web-mail-identity';const av=document.createElement('span');av.className='sp-web-mail-avatar';if(ssrc){const img=document.createElement('img');img.src=ssrc;img.alt='';av.appendChild(img);}else av.textContent=String(m.senderName||'差').trim().slice(0,1)||'差';const who=document.createElement('div');who.className='sp-web-mail-who';const name=document.createElement('strong');name.textContent=m.senderName||'差出人';const addr=document.createElement('span');addr.textContent=m.senderAddress||'';who.append(name,addr);identity.append(av,who);
          const routes=document.createElement('div');routes.className='sp-web-mail-routes';const to=String(m.to||'').trim(),cc=String(m.cc||'').trim();if(to){const x=document.createElement('div');x.textContent='To: '+to;routes.appendChild(x);}if(cc){const x=document.createElement('div');x.textContent='CC: '+cc;routes.appendChild(x);}
          const tx=document.createElement('div');tx.className='sp-web-mail-text';tx.textContent=String(scene.text||'');
          detail.append(top,subject,identity,routes,tx);if(m.attachmentName){const att=document.createElement('div');att.className='sp-web-mail-attachment';att.textContent='📎 '+String(m.attachmentName);detail.appendChild(att);}wrap.append(summary,detail);body.appendChild(wrap);item.append(num,body);fragment.appendChild(item);
          const toggle=e=>{e.preventDefault();e.stopPropagation();wrap.classList.toggle('is-open');};summary.addEventListener('pointerdown',e=>e.stopPropagation());summary.addEventListener('click',toggle);continue;
        }

        if (historyPresentation.view === 'web-sns') {
          item.classList.add('sp-history-web-sns');
          const m=historyPresentation.webSNS||{},row=document.createElement('div');row.className='sp-web-sns-row';
          const profileUrl=(()=>{try{const u=new URL(String(m.profileUrl||''),location.href);return /^https?:$/.test(u.protocol)?u.href:'';}catch(_){return '';}})();
          const avatar=document.createElement(profileUrl?'a':'div');avatar.className='sp-web-sns-avatar';if(profileUrl){avatar.href=profileUrl;avatar.target='_blank';avatar.rel='noopener noreferrer';avatar.addEventListener('click',e=>{e.stopPropagation();if(!window.confirm('外部プロフィールを開きます。'))e.preventDefault();});}
          const src=m.icon||ahakoAvatarSrc(m.iconPreset);if(src){const img=document.createElement('img');img.src=src;img.alt='';avatar.appendChild(img);}else avatar.textContent=String(m.name||'ユ').trim().slice(0,1)||'ユ';
          const content=document.createElement('div');content.className='sp-web-sns-content';
          const head=document.createElement('div');head.className='sp-web-sns-head';
          const identity=document.createElement(profileUrl?'a':'span');identity.className='sp-web-sns-identity';if(profileUrl){identity.href=profileUrl;identity.target='_blank';identity.rel='noopener noreferrer';identity.addEventListener('click',e=>{e.stopPropagation();if(!window.confirm('外部プロフィールを開きます。'))e.preventDefault();});}
          const nm=document.createElement('strong');nm.textContent=m.name||'ユーザー';const hd=document.createElement('span');hd.className='sp-web-sns-handle';hd.textContent=m.handle||'@user';identity.append(nm,hd);head.appendChild(identity);
          const tm=this._logTimeText(scene,historyPresentation);if(tm){const time=document.createElement('span');time.className='sp-web-sns-time';time.textContent=tm;head.appendChild(time);}
          const tx=document.createElement('div');tx.className='sp-web-sns-text';tx.textContent=m.deleted?'この投稿は削除されました':String(scene.text||'');
          const metrics=document.createElement('div');metrics.className='sp-web-sns-metrics';metrics.textContent=`♡ ${Math.max(0,Number(m.likes)||0)}   ↻ ${Math.max(0,Number(m.reposts)||0)}   💬 ${Math.max(0,Number(m.replies)||0)}`;
          content.append(head,tx,metrics);row.append(avatar,content);body.appendChild(row);item.append(num,body);fragment.appendChild(item);continue;
        }
        if (historyPresentation.view === 'web-review' && (scene.text || scene.subText)) {
          item.classList.add('sp-history-web-review');
          const r=historyPresentation.webReview||{};const row=document.createElement('div');row.className='sp-web-review-row';
          const icon=document.createElement('div');icon.className='sp-web-review-icon';if(r.icon||ahakoAvatarSrc(r.iconPreset)){const img=document.createElement('img');img.src=ahakoAvatarSrc(r.iconPreset)||r.icon;img.alt='';icon.appendChild(img);}else icon.textContent=String(r.name||'ゲ').trim().slice(0,1)||'ゲ';
          const reviewBody=document.createElement('div');reviewBody.className='sp-web-review-body';const head=document.createElement('div');head.className='sp-web-review-head';const name=document.createElement('span');name.className='sp-web-review-name';name.textContent=r.name||scene.subText||'ゲスト';head.appendChild(name);
          if(r.verified){const v=document.createElement('span');v.className='sp-web-review-verified';v.textContent='確認済み';head.appendChild(v);}const stars=document.createElement('div');stars.className='sp-web-review-stars';const rating=Math.max(1,Math.min(5,Number(r.rating)||5));stars.textContent='★'.repeat(rating)+'☆'.repeat(5-rating);const tx=document.createElement('div');tx.className='sp-web-review-text';tx.textContent=String(scene.text||'');const meta=document.createElement('div');meta.className='sp-web-review-meta';const tm=this._logTimeText(scene,historyPresentation);if(tm)meta.textContent=tm;reviewBody.append(head,stars,tx,meta);row.append(icon,reviewBody);body.appendChild(row);item.append(num,body);fragment.appendChild(item);continue;
        }

        if (historyPresentation.view === 'web-comment' && (scene.text || scene.subText)) {
          item.classList.add('sp-history-web-comment');
          const c=historyPresentation.webComment||{};
          const row=document.createElement('span');row.className='sp-history-web-comment-row'+(c.replyTo?' is-reply':'');
          const icon=document.createElement('span');icon.className='sp-history-web-comment-icon';
          if(c.icon||ahakoAvatarSrc(c.iconPreset)){const img=document.createElement('img');img.src=c.icon||ahakoAvatarSrc(c.iconPreset);img.alt='';icon.appendChild(img);}else if(c.iconPreset){icon.classList.add('sp-comment-preset','is-'+String(c.iconPreset).replace(/[^a-z0-9_-]/gi,''));icon.textContent={moon:'☾',star:'✦',coffee:'●',cat:'⌁',book:'▤',leaf:'◆',night:'●',plain:'●'}[c.iconPreset]||'●';}else icon.textContent=c.iconText||'●';
          const commentBody=document.createElement('span');commentBody.className='sp-history-web-comment-body';
          const name=document.createElement('span');name.className='sp-history-web-comment-name';name.textContent=c.name||scene.subText||'名無しさん';commentBody.appendChild(name);
          const tx=document.createElement('span');tx.className='sp-history-web-comment-text';tx.textContent=this._messageStateDeleted(scene,historyPresentation)?'このコメントは削除されました':String(scene.text||'');commentBody.appendChild(tx);
          const meta=document.createElement('span');meta.className='sp-history-web-comment-meta';
          const tm=this._logTimeText(scene,historyPresentation);if(tm){const t=document.createElement('span');t.textContent=tm;meta.appendChild(t);}
          const likes=document.createElement('span');likes.textContent=`♡ ${Math.max(0,Number(c.reaction?.mode==='dynamic'?c.reaction?.end:(c.reaction?.value??c.likes))||0)}`;meta.appendChild(likes);
          if(c.replyTo){const rep=document.createElement('span');rep.textContent='返信';meta.appendChild(rep);}
          commentBody.appendChild(meta);row.append(icon,commentBody);body.appendChild(row);
        } else
        if (historyPresentation.view === 'web-board' && (scene.text || scene.subText)) {
          item.classList.add('sp-history-web-board');
          const meta=historyPresentation.webBoard||{};
          const post=document.createElement('span');post.className='sp-history-web-board-post';
          const head=document.createElement('span');head.className='sp-history-web-board-head';
          const no=meta.number!==undefined&&meta.number!==''?String(meta.number):'';
          const name=String(meta.name||scene.subText||'名無しさん');
          const date=this._logTimeText(scene,historyPresentation),uid=String(meta.userId||''),email=String(meta.email||'');
          if(no){const el=document.createElement('span');el.className='sp-history-web-board-no';el.textContent=no;head.appendChild(el);}
          const nm=document.createElement('span');nm.className='sp-history-web-board-name';nm.textContent='名前：'+name;head.appendChild(nm);
          if(email){const el=document.createElement('span');el.className='sp-history-web-board-email';el.textContent='['+email+']';head.appendChild(el);}
          if(date){const el=document.createElement('span');el.className='sp-history-web-board-date';el.textContent=date;head.appendChild(el);}
          if(uid){const el=document.createElement('span');el.className='sp-history-web-board-id';el.textContent='ID:'+uid;head.appendChild(el);}
          post.appendChild(head);
          if(meta.replyTo){const reply=document.createElement('span');reply.className='sp-history-web-board-reply';reply.textContent=this._boardReplyLabel(meta);reply.tabIndex=0;reply.setAttribute('role','button');this._bindBoardAnchor(reply,scene,meta);post.appendChild(reply);}
          if(scene.text){const tx=document.createElement('span');tx.className='sp-history-web-board-text';tx.textContent=this._messageStateDeleted(scene,historyPresentation)?'この書き込みは削除されました':scene.text;post.appendChild(tx);}
          body.appendChild(post);
        } else if (historyPresentation.view === 'chat' && (scene.text || scene.subText)) {
          item.classList.add('sp-history-chat');
          const align = historyPresentation.text?.align === 'right' ? 'right' : 'left';
          item.dataset.chatSide = align;
          const chatIndex=this.document.scenes.indexOf(scene);
          item.dataset.chatContinuation=String(this._chatContinues(this.document.scenes[chatIndex-1],scene));

          const chatRow = document.createElement('span');
          chatRow.className = 'sp-history-chat-row';

          const icon = document.createElement('span');
          icon.className = 'sp-history-chat-icon';
          const iconSrc = this._chatIconSource(historyPresentation);
          if (iconSrc) {
            const img = this._chatIconImage(iconSrc);
            icon.appendChild(img);
          } else {
            icon.textContent = historyPresentation.chat?.iconText || '●';
          }

          const chatBody = document.createElement('span');
          chatBody.className = 'sp-history-chat-body';

          if (scene.subText) {
            const speaker = document.createElement('span');
            speaker.className = 'sp-history-chat-speaker';
            speaker.textContent = scene.subText;
            this._applyTextStyle(speaker, historyPresentation.subText || {}, true);
            chatBody.appendChild(speaker);
          }

          const historyChatCancelled=this._messageStateDeleted(scene,historyPresentation);
          let historyBubbleLine=null;
          if (scene.text && !historyChatCancelled) {
            historyBubbleLine=document.createElement('span');historyBubbleLine.className='sp-history-chat-bubble-line';
            const bubble = document.createElement('span');
            bubble.className = 'sp-history-chat-bubble';
            if (historyPresentation.chat?.bubbleColor) {
              bubble.style.background = historyPresentation.chat.bubbleColor;
            }

            const text = document.createElement('span');
            text.className = 'sp-history-chat-text';
            text.textContent = chatDisplayText(scene.text);
            this._applyTextStyle(text, historyPresentation.text || {}, false);
            if (historyPresentation.chat?.bubbleTextColor) {
              text.style.setProperty('color', String(historyPresentation.chat.bubbleTextColor), 'important');
            }
            bubble.appendChild(text);
            historyBubbleLine.appendChild(bubble);
          }
          const historyChatTime=this._chatTimeParts(scene,historyPresentation);
          if(!historyChatCancelled && historyChatTime.time){
            const meta=document.createElement('span');meta.className='sp-history-chat-meta';
            if(align==='right' && this._chatReadMode(scene,historyPresentation)!=='none' && this._chatReadVisible(scene,historyPresentation)){const read=document.createElement('span');read.className='sp-history-chat-read';read.textContent='既読';meta.appendChild(read);}
            const tm=document.createElement('span');tm.className='sp-history-chat-time';tm.textContent=historyChatTime.time;meta.appendChild(tm);
            if(historyBubbleLine)historyBubbleLine.appendChild(meta);else chatBody.appendChild(meta);
          }
          if(historyBubbleLine)chatBody.appendChild(historyBubbleLine);
          if(historyChatCancelled){
            const cancelled=document.createElement('span');
            cancelled.className='sp-history-chat-cancelled-message';
            cancelled.textContent='メッセージの送信を取り消しました';
            cancelled.style.cssText='display:block;font-size:12px;line-height:1.5;color:rgba(120,120,120,.78);font-weight:400;text-align:center;padding:5px 10px;';
            chatBody.appendChild(cancelled);
            chatRow.appendChild(chatBody);
          }else{
            chatRow.append(icon, chatBody);
          }
          body.appendChild(chatRow);
        } else if (scene.type === 'sound' && !scene.text) {
          const mark = document.createElement('span');
          mark.className = 'sp-history-text';
          mark.textContent = '♪';
          body.appendChild(mark);
        } else {
          const text = document.createElement('span');
          text.className = 'sp-history-text';
          this._appendIOSPresentationSafeText(text, scene.text || '');
          // History is still a navigator, but typography should identify the
          // actual Scene the author is reviewing.
          this._applyTextStyle(text, scene.presentation?.text || {}, false);
          body.appendChild(text);

          if (scene.subText) {
            const sub = document.createElement('span');
            sub.className = 'sp-history-subtext';
            this._appendIOSPresentationSafeText(sub, scene.subText);
            this._applyTextStyle(sub, scene.presentation?.subText || {}, true);
            body.appendChild(sub);
          }
        }

        this._appendSceneImage(body, scene, historyPresentation, { history:true });

        item.append(num, body);
        fragment.appendChild(item);
      }
      // Keep native LTR scrolling (no negative RTL scrollLeft), with older
      // Scenes physically to the right for Japanese vertical reading.
      if (this._historyHorizontal) fragment.replaceChildren(...Array.from(fragment.childNodes).reverse());
      this.els.historyList.appendChild(fragment);
      // Measure the drum once after rebuilding it. Scroll-time depth updates can
      // then use cached centers instead of forcing layout for every Scene.
      this.historyMetrics = null;
      this.historyDepthItems.clear();
    }

    _scheduleHistoryDepth() {
      if (this.historyScrollRaf) return;
      this.historyScrollRaf = requestAnimationFrame(() => {
        this.historyScrollRaf = 0;
        this._updateHistoryDepth();
      });
    }

    _updateHistoryDepth() {
      if (!this.historyOpen) return;
      const scroll = this.els.historyScroll;
      const items = Array.from(this.els.historyList.querySelectorAll('.sp-history-item'));
      if (!items.length) return;

      // Building this cache may read layout once, when History opens/rebuilds.
      // The hot scroll path below does not call getBoundingClientRect() per Scene.
      if (!this.historyMetrics || this.historyMetrics.length !== items.length) {
        this.historyMetrics = items.map((item) => ({
          item,
          center: this._historyItemCenter(item)
        })).sort((a, b) => a.center - b.center);
      }

      const metrics = this.historyMetrics;
      const extent = this._historyHorizontal ? scroll.clientWidth : scroll.clientHeight;
      const center = (this._historyHorizontal ? scroll.scrollLeft : scroll.scrollTop) + extent / 2;

      // Binary-search the nearest cached Scene center.
      let lo = 0, hi = metrics.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (metrics[mid].center < center) lo = mid + 1;
        else hi = mid;
      }
      let nearestIndex = lo;
      if (nearestIndex > 0 && Math.abs(metrics[nearestIndex - 1].center - center) <= Math.abs(metrics[nearestIndex].center - center)) {
        nearestIndex -= 1;
      }

      // Only the small visible neighbourhood needs the drum depth effect.
      // Clear the previously touched nodes, then update roughly ±6 Scenes.
      this.historyDepthItems.forEach((item) => {
        item.style.removeProperty('--sp-history-depth');
        item.classList.remove('is-nearest');
      });
      this.historyDepthItems.clear();

      const radius = 6;
      const start = Math.max(0, nearestIndex - radius);
      const end = Math.min(metrics.length - 1, nearestIndex + radius);
      const depthRange = Math.max(1, extent * 0.58);
      for (let i = start; i <= end; i += 1) {
        const entry = metrics[i];
        const distance = Math.abs(entry.center - center);
        const normalized = clamp(distance / depthRange, 0, 1);
        entry.item.style.setProperty('--sp-history-depth', String(normalized));
        if (i === nearestIndex) entry.item.classList.add('is-nearest');
        this.historyDepthItems.add(entry.item);
      }
    }

    refreshCurrent(options = {}) {
      const nextDocument = options.document || null;
      if (nextDocument) this.document = nextDocument;
      if (!this.document || !this.document.scenes?.length) return false;
      this.refreshDocumentChrome();

      let nextIndex = options.index == null ? this.index : Number(options.index);
      if (!Number.isFinite(nextIndex)) nextIndex = this.index;
      nextIndex = Math.max(0, Math.min(nextIndex, this.document.scenes.length - 1));

      this._clearAutoTimer();
      this._resetPresentationRuntime();
      this._resetBackgroundRuntime();
      this._endingAudioStarted = false;
      this.ended = false;
      if (this.els?.ending) this.els.ending.hidden = true;
      this.index = nextIndex;
      this.maxVisitedIndex = Math.max(this.maxVisitedIndex, nextIndex);
      // Authoring may mutate the current Scene's background while retaining the
      // same document object. Keep earlier prefixes, invalidate this Scene onward.
      if (this._backgroundStateCacheDocument !== this.document) {
        this._backgroundStateCacheDocument = this.document;
        this._backgroundStateCache = [];
      } else if (Array.isArray(this._backgroundStateCache)) {
        this._backgroundStateCache.length = Math.min(this._backgroundStateCache.length, nextIndex);
      }

      // Live-authoring refresh: redraw the current Scene through the real Player
      // renderer and replay its presentation immediately, but do not seek/restart
      // persistent audio unless the caller explicitly asks for it.
      this._audioRenderMode = options.preserveAudio === false ? 'restore' : 'preview';
      this._render();
      emit(this.host, 'sceneplayer:refresh', {
        index: this.index,
        scene: this.currentScene,
        preserveAudio: options.preserveAudio !== false
      });
      return true;
    }

    goToVisited(sceneOrIndex) {
      if (!this.document) return false;
      let nextIndex = -1;
      if (typeof sceneOrIndex === 'number') nextIndex = sceneOrIndex;
      else if (typeof sceneOrIndex === 'string') nextIndex = this.document.scenes.findIndex((s) => s.id === sceneOrIndex);
      if (nextIndex < 0 || nextIndex > (this.options.historyAllScenes ? this.document.scenes.length - 1 : this.maxVisitedIndex)) return false;
      return this.goTo(nextIndex, { audioMode: 'history' });
    }

    goTo(sceneOrIndex, options = {}) {
      if (!this.document) return false;
      let nextIndex = -1;
      if (typeof sceneOrIndex === 'number') nextIndex = sceneOrIndex;
      else if (typeof sceneOrIndex === 'string') nextIndex = this.document.scenes.findIndex((s) => s.id === sceneOrIndex);
      if (nextIndex < 0 || nextIndex >= this.document.scenes.length) return false;

      this._clearAutoTimer();
      this._resetPresentationRuntime();
      this._resetBackgroundRuntime();
      this._endingAudioStarted = false;
      this.ended = false;
      this.els.ending.hidden = true;
      this.index = nextIndex;
      this._audioRenderMode = options.audioMode === 'history' ? 'history' : 'restore';
      this._render();
      emit(this.host, 'sceneplayer:scenechange', { index: this.index, scene: this.currentScene, direction: 'jump' });
      return true;
    }

    showCover(options = {}) {
      if (!this.document || !this.els?.cover) return false;
      if (options.restart) {
        // A completed reading can leave the swipe/click guard armed on iOS.
        // Returning to Cover starts a genuinely fresh input session.
        this.suppressNextClick = false;
        this._finishVisibleEntranceEffects();
        this._clearAutoTimer();
        this._resetPresentationRuntime();
        this._resetChatReadRuntime();
        this._resetBackgroundRuntime();
        this._stopAllAudio(true);
        this.audioPlaybackArmed = false;
        this.index = 0;
        this.maxVisitedIndex = 0;
        this.closeHistory({ keepVisualState: true });
        this.ended = false;
        this.els.ending.hidden = true;
        this._audioRenderMode = 'restore';
        this._render();
      }
      this.refreshDocumentChrome();

      // Public Player parity:
      // Cover can be reopened/re-rendered after load, so explicitly reapply
      // authored per-field typography here as well. This prevents CSS defaults
      // from restoring the original cover sizes after publication.
      const coverStyles=this.document.cover?.styles||{};
      const coverSizeScale={small:.78,normal:1,large:1.28,xl:1.6,xxl:2.05,fullscreen:2.65,giant:3.25,breakout:4.0};
      const coverFontMap={
        serif:'var(--sp-font-serif)',
        sans:'var(--sp-font-sans)',
        mono:'var(--sp-font-mono)'
      };
      const coverStyleTargets=[
        [this.els.coverTitle,'title'],
        [this.els.coverSubtitle,'subtitle'],
        [this.els.coverAuthor,'author'],
        [this.els.coverEpisode,'episode'],
        [this.els.coverEpisodeTitle,'episodeTitle']
      ];
      for(const [el,key] of coverStyleTargets){
        if(!el)continue;
        const st=coverStyles[key]||{};
        el.style.removeProperty('font-size');
        el.style.removeProperty('font-family');
        el.style.removeProperty('color');
        const baseSize=parseFloat(getComputedStyle(el).fontSize)||16;

        if(st.color){
          el.style.setProperty('color',String(st.color),'important');
        }
        if(st.size && st.size!=='auto'){
          const rawSize=st.size;
          const numericSize=typeof rawSize==='number'?Number(rawSize):(/^\d+(?:\.\d+)?(?:px)?$/i.test(String(rawSize).trim())?parseFloat(String(rawSize)):NaN);
          const resolved=Number.isFinite(numericSize)
            ? numericSize
            : baseSize*(coverSizeScale[String(rawSize)]||1);
          if(Number.isFinite(resolved))el.style.setProperty('font-size',`${resolved}px`,'important');
        }
        if(st.fontFamily && st.fontFamily!=='inherit'){
          const family=coverFontMap[String(st.fontFamily)];
          if(family)el.style.setProperty('font-family',family,'important');
        }
      }

      const cover=this.document.cover||{};
      const src=String(cover.src||cover.url||cover.image||'').trim();
      if(this.els.coverBg){
        this.els.coverBg.style.backgroundImage=src?`url("${src.replace(/"/g,'\\"')}")`:'none';
        this.els.coverBg.style.backgroundSize=cover.fit==='contain'?'contain':'cover';
        const viewportWidth=Math.max(1,Number(this.host?.clientWidth)||Number(global.innerWidth)||1),viewportHeight=Math.max(1,Number(this.host?.clientHeight)||Number(global.innerHeight)||1),coverDevice=Math.min(viewportWidth,viewportHeight)<=600?'phone':viewportWidth>=1100?'pc':'tablet';
        this.els.coverBg.style.backgroundPosition=cover.positions?.[coverDevice]||cover.position||'center center';
      }
      const coverText=this.document.cover?.text||{}; // legacy fallback only
      const visibility=this.document.cover?.visibility||{};
      const coverValue=(key,fallback='')=>{
        const clean=String(fallback??'');
        if(clean.trim() && !(key==='title'&&clean.trim()==='Untitled'))return clean;
        return Object.prototype.hasOwnProperty.call(coverText,key)?String(coverText[key]??''):'';
      };
      const coverVisible=(key,value)=>{
        if(Object.prototype.hasOwnProperty.call(visibility,key))return visibility[key]!==false&&Boolean(String(value||'').trim());
        if(Object.prototype.hasOwnProperty.call(coverText,key)&&String(coverText[key]??'')==='')return false;
        return Boolean(String(value||'').trim());
      };
      const logoSrc=String(this.document.cover?.logo?.src||'').trim();
      if(this.els.coverLogo){this.els.coverLogo.src=logoSrc;this.els.coverLogo.hidden=!logoSrc;}
      if(this.els.coverAuthor){const author=coverValue('author',this.document.author||'');this.els.coverAuthor.textContent=author;this.els.coverAuthor.hidden=!coverVisible('author',author);}
      if(this.els.coverEpisode){const ep=coverValue('episode',this.document.metadata?.episode||this.document.episode||'');this.els.coverEpisode.textContent=ep;this.els.coverEpisode.hidden=!coverVisible('episode',ep);}
      if(this.els.coverEpisodeTitle){const epTitle=coverValue('episodeTitle',this.document.metadata?.episodeTitle||this.document.episodeTitle||'');this.els.coverEpisodeTitle.textContent=epTitle;this.els.coverEpisodeTitle.hidden=!coverVisible('episodeTitle',epTitle);}
      if(this.els.coverTitle){const title=coverValue('title',this.document.title||'');this.els.coverTitle.textContent=title;this.els.coverTitle.hidden=Boolean(logoSrc)||!coverVisible('title',title);}
      if(this.els.coverSubtitle){const sub=coverValue('subtitle',this.document.metadata?.subtitle||this.document.subtitle||'');this.els.coverSubtitle.textContent=sub;this.els.coverSubtitle.hidden=!coverVisible('subtitle',sub);}
      this.els.cover.dataset.startTrigger='tap';
      this._stopSceneParticles();this._stopSceneEnvironment();this._stopSceneProjectile();
      this.els.cover.hidden=false;
      this.host.classList.add('sp-cover-open');
      return true;
    }

    _beginFromCover(startEvent) {
      this._requestMotionPermissionIfNeeded();
      if(!this.document || !this.els?.cover)return false;
      // Cover -> Scene 1 must always re-arm navigation as well as audio.
      // Without this reset a synthetic click suppressed at the end of the first
      // read could consume the first input of the second read and leave the
      // restarted Player apparently frozen while Scene 1 SE still played.
      this._finishedBgmCues = new WeakSet();
      this.suppressNextClick = false;
      this.ended = false;
      this._endingAudioStarted = false;
      this.unlockAudio(true);
      // Audio Manager V1: START only preloads future sources. It never play()s them.
      // Each Scene cue owns the first real play() for its source.
      if (this._iosStableMediaBank) this._primeIOSMediaBank();
      // Keep the opaque Cover in front while Scene 1 is fully rendered.
      // iPhone Safari otherwise exposes the raw background for one frame before
      // blur/dim/vignette and the authored transition are installed.
      const coverToReveal = this.els.cover;
      // Treat the first render after the cover as a fresh load so Scene 1
      // one-shot SE is queued/played from the same trusted start gesture.
      // `restore` only reconstructs persistent BGM/Ambient and intentionally
      // skips one-shots, which made Scene 1 SE silent.
      this._audioRenderMode='load';
      this.playbackTimelineStartedAt=performance.now();
      this._render();
      // Commit the fully styled Scene 1 before removing the opaque Cover.
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(coverToReveal){ coverToReveal.hidden=true; this.host.classList.remove('sp-cover-open'); }
      }));
      // A work may start directly in its comic viewer. Open the first Scene's
      // image from the same trusted cover gesture so iOS Safari keeps the action
      // attached to the user's tap. Works without a usable image fall back to Scene.
      if(this.document?.cover?.startMode==='comic'){
        const firstImage=this.els?.stage?.querySelector('.sp-scene.is-active .sp-scene-image');
        firstImage?._sceneImageOpenForReading?.(startEvent);
      }
      // V112 — keyboard reading starts immediately after START. Do not require
      // an extra click on the Scene just to move focus from the Cover controls.
      this.els?.stage?.focus?.({preventScroll:true});
      requestAnimationFrame(()=>this.els?.stage?.focus?.({preventScroll:true}));
      emit(this.host,'sceneplayer:coverstart',{document:this.document,index:this.index,at:this.playbackTimelineStartedAt});
      return true;
    }

    // External shells (Public Player / future Local Player) can own their own
    // cover UI while still starting Core from the same trusted user gesture.
    begin({ deferDelayedSE = false } = {}) {
      this._openingSECues = deferDelayedSE ? [] : null;
      return this._beginFromCover();
    }

    restart() {
      if (!this.document) return;
      this._finishVisibleEntranceEffects();
      this._clearAutoTimer();
      this._resetPresentationRuntime();
      this._resetChatReadRuntime();
      this._resetBackgroundRuntime();

      // Restart means a fresh reading session, not an immediate audio restart.
      // Stop current audio, clear old queued work, disarm playback, then rebuild
      // scene-1 audio as pending until the reader taps the stage again.
      this._stopAllAudio(true);
      this.audioPlaybackArmed = false;
      this._endingAudioStarted = false;

      this.index = 0;
      this.maxVisitedIndex = 0;
      this.closeHistory({ keepVisualState: true });
      this.ended = false;
      this.els.ending.hidden = true;
      this._audioRenderMode = 'restore';
      this._render();
      this.showCover();
      emit(this.host, 'sceneplayer:restart', { scene: this.currentScene });
    }

    _playEndingAudio() {
      if (this._endingAudioStarted) return false;
      const commands = Array.isArray(this.document?.ending?.audio) ? this.document.ending.audio : [];
      const playable = commands.filter((command) => command?.channel === 'oneshot' && command?.src && ['play','start'].includes(command.action || 'play'));
      if (!playable.length) return false;
      this._endingAudioStarted = true;

      // V2.18 iOS: use exactly the same live-media one-shot bank that already
      // works for Scene 1 / Scene 2 SE. The ending source was added to that bank
      // during load() and primed in the trusted START/AUTO gesture, so finish()
      // performs only seek + gate-open on an already-playing stable element.
      if (this._iosStableMediaBank) {
        const command = {
          ...playable[0],
          src: this._resolveCoreAudioSrc(playable[0].src),
          action: 'play',
          role: 'ending-se'
        };
        if (this._playIOSBankOneShot(command)) return true;

        // Keep the dedicated element only as a diagnostic last resort. It is no
        // longer the primary iPhone path because device testing showed that its
        // muted long-running playback could stay silent when reopened at ending.
        emit(this.host, 'sceneplayer:endingbankmiss', { src: command.src });
      }

      playable.forEach((item) => this._playOneShot({
        ...item,
        src: this._resolveCoreAudioSrc(item.src),
        action: 'play',
        role: 'ending-se'
      }));
      return true;
    }

    finish() {
      if (!this.document || this.ended) return;
      this.stopAuto();
      this._resetPresentationRuntime();
      this._resetBackgroundRuntime();
      this.ended = true;
      [this.els.bgA,this.els.bgB].forEach(layer=>layer?.querySelector("video.sp-background-video")?.pause());
      this.els.ending.classList.remove('is-visible');
      this.els.ending.hidden = false;
      this._playEndingAudio();

      // Match the Public Player ending timing:
      // - ending copy begins its own 280ms-delayed fade immediately
      // - action boxes keep their CSS 3000ms afterglow delay
      requestAnimationFrame(() => {
        requestAnimationFrame(() => this.els.ending?.classList.add('is-visible'));
      });

      emit(this.host, 'sceneplayer:end', { document: this.document, index: this.index });
    }

    setMuted(muted = true) {
      this.muted = Boolean(muted);
      if (this._iosStableMediaBank) {
        this._iosAudioBank?.forEach((entry) => {
          if (!entry?.audio) return;
          try { entry.audio.muted = this.muted || !entry.active; } catch (_) {}
          if (entry.gainNode && this.audioContext && (this.muted || !entry.active)) {
            try { entry.gainNode.gain.setValueAtTime(0, this.audioContext.currentTime); } catch (_) { entry.gainNode.gain.value = 0; }
          }
          if (!this.muted && entry.active) this._setIOSBankEntryVolume(entry, entry.targetVolume ?? 1, 0);
        });
      }
      Object.values(this.audioEls || {}).forEach((audio) => {
        try { audio.muted = this.muted; } catch (_) {}
      });
      this.oneshots.forEach((audio) => {
        try { audio.muted = this.muted; } catch (_) {}
      });
      Object.values(this._bufferPersistent || {}).forEach((rec) => {
        if (rec?.gain) this._fadeBufferGain(rec.gain, this.muted ? 0 : (rec.volume ?? 1), 0);
      });
      (this._bufferOneShots || []).forEach((rec) => {
        const vol = clamp(asNumber(rec?.command?.volume, 1), 0, 1);
        if (rec?.gain) this._fadeBufferGain(rec.gain, this.muted ? 0 : vol, 0);
      });
      for(const layer of [this.els?.bgA,this.els?.bgB]){const v=layer?.querySelector('video.sp-background-video');if(v)v.muted=this.muted||!this.audioPlaybackArmed||v._ahVideoConfig?.muted!==false;}
      emit(this.host, 'sceneplayer:mutechange', { muted: this.muted });
      return this.muted;
    }

    toggleMuted() {
      return this.setMuted(!this.muted);
    }

    isMuted() {
      return Boolean(this.muted);
    }

    startAuto() {
      if (!this.document || this.ended || this.auto) return;
      this.unlockAudio(true);
      this.auto = true;
      this.els.auto.classList.add('is-on');
      this.els.auto.setAttribute('aria-pressed', 'true');

      // Audio Manager V1: AUTO may preload future sources, but never silently play
      // them. AUTO and manual Scene changes use the exact same cue path.
      const prime = this._iosStableMediaBank
        ? this._primeIOSMediaBank()
        : (this._iosBufferAudio ? this._preloadDocumentAudioBuffers() : this._primeFutureAudioPlayback());
      Promise.resolve(prime).finally(() => {
        if (!this.auto || this.ended) return;
        this._scheduleAuto();
      });
      emit(this.host, 'sceneplayer:autochange', { auto: true });
    }

    stopAuto() {
      this.auto = false;
      this._clearAutoTimer();
      if (this.els?.auto) {
        this.els.auto.classList.remove('is-on');
        this.els.auto.setAttribute('aria-pressed', 'false');
      }
      if (this.host) emit(this.host, 'sceneplayer:autochange', { auto: false });
    }

    toggleAuto() {
      this.auto ? this.stopAuto() : this.startAuto();
    }

    _clearAutoTimer() {
      if (this.autoTimer) clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }

    _videoAutoDelay(delay) {
      const v=this._currentBackgroundLayer()?.querySelector('video.sp-background-video');
      const cfg=v?._ahVideoConfig;
      if(!v || !cfg || !['video','both'].includes(cfg.autoSync) || cfg.mode==='freeze' || v._ahScenePaused || v._ahVideoFailed || v.error)return delay;
      return cfg.autoSync==='video'?0:delay;
    }

    _waitVideoAuto(callback) {
      const idx=this.index;
      const v=this._currentBackgroundLayer()?.querySelector('video.sp-background-video');
      const cfg=v?._ahVideoConfig;
      const started=performance.now();
      const poll=()=>{
        this.autoTimer=null;
        if(!this.auto || this.ended || this.index!==idx)return;
        if(v && v.isConnected && ['video','both'].includes(cfg?.autoSync) && cfg.mode!=='freeze' && !v._ahScenePaused && !v._ahHeld && !v._ahCycleDone && !v._ahVideoFailed && !v.error && !(v.readyState<2 && performance.now()-started>15000)){
          this.autoTimer=setTimeout(poll,100);return;
        }
        callback();
      };
      poll();
    }

    _scheduleAuto() {
      if (!this.auto || this.ended || !this.currentScene || this.typingState) return;
      this._clearAutoTimer();
      const cue=asNumber(this.currentScene.cueAt,NaN);
      if(!this.playbackTimelineStartedAt)this.playbackTimelineStartedAt=performance.now()-(Number.isFinite(cue)?Math.max(0,cue):0);
      const nextCue=asNumber(this.document?.scenes?.[this.index+1]?.cueAt,NaN);
      const authoredPause=Math.max(0,asNumber(this.currentScene.pause,this.options.autoDelay));
      const entranceDelay=this._effectDelayMs(this.currentScene);
      const entranceDuration=clamp(asNumber(this.currentScene.presentation?.effectTiming?.duration, .8), .08, 6)*1000;
      // Respect an explicit next cue; relative playback should allow a delayed entrance to finish.
      const pause=entranceDelay>0?Math.max(authoredPause,entranceDelay+entranceDuration):authoredPause;
      const targetElapsed=Number.isFinite(nextCue)?Math.max(0,nextCue):(Number.isFinite(cue)?Math.max(0,cue)+pause:NaN);
      const delay=Number.isFinite(targetElapsed)?Math.max(0,(this.playbackTimelineStartedAt+targetElapsed)-performance.now()):pause;
      this.autoTimer = setTimeout(() => {
        this.autoTimer = null;
        this._waitVideoAuto(()=>{
        if (this.index >= this.document.scenes.length - 1) {
          // V2.19: open the already-primed ending-SE bank entry while AUTO's
          // audio session is still fully active. finish() then only changes UI.
          this._playEndingAudio();
          this.finish();
        } else this.next();
      });
      }, this._videoAutoDelay(delay));
    }


    _clearLayoutTimers() {
      this.layoutTimers.forEach((timer) => clearTimeout(timer));
      this.layoutTimers.length = 0;
    }

    _layoutTimeout(fn, delay) {
      const timer = setTimeout(() => {
        const i = this.layoutTimers.indexOf(timer);
        if (i >= 0) this.layoutTimers.splice(i, 1);
        fn();
      }, Math.max(0, delay));
      this.layoutTimers.push(timer);
      return timer;
    }

    _sceneGap(prevScene, nextScene) {
      // Consecutive chat bubbles form one speaker's message group.
      if (nextScene?.presentation?.flow !== 'horizontal' && this._chatContinues(prevScene, nextScene)) return 8;
      const prevType = prevScene?.type || 'text';
      const nextType = nextScene?.type || 'text';
      if (prevType === 'sound' || nextType === 'sound') return this.options.soundGap;
      if (prevType !== nextType) return this.options.largeGap;
      if (prevType === 'dialogue') return this.options.dialogueGap;
      return this.options.baseGap;
    }

    // All layout/drag coordinates are logical CSS pixels, including scaled Studio previews.
    _layoutScale() {
      const stage=this.els?.stage;
      return stage?.clientWidth ? Math.max(.01,stage.getBoundingClientRect().width/stage.clientWidth) : 1;
    }

    _logicalRect(rect) {
      const scale=this._layoutScale();
      return Object.fromEntries(['left','right','top','bottom','width','height'].map(key=>[key,rect[key]/scale]));
    }

    _measureSceneGeometry(node, stageRect) {
      node.querySelector(':scope > .sp-handdrawn-frame')?._spFitHanddrawnFrame?.();
      node.classList.add('sp-layout-measuring');
      const nodeRect=this._logicalRect(node.getBoundingClientRect());
      const boxHeight=Math.max(1,nodeRect.height);
      const text=node.querySelector('.sp-text');
      const frame=node.querySelector('.sp-handdrawn-frame');
      const vertical=text?.dataset?.writingMode==='vertical-rl';
      let inkLeft=0,inkRight=Math.max(1,nodeRect.width),inkTop=0,inkBottom=boxHeight;
      const contentRects=[];
      const addElementRect=(element)=>{
        if(!element)return;
        const rect=this._logicalRect(element.getBoundingClientRect());
        if(rect.width>0&&rect.height>0)contentRects.push(rect);
      };
      const addTextRects=(element)=>{
        if(!element)return;
        try{
          const range=document.createRange();
          range.selectNodeContents(element);
          const rects=[...range.getClientRects()].map(rect=>this._logicalRect(rect)).filter(rect=>rect.width>0&&rect.height>0);
          range.detach?.();
          if(rects.length)contentRects.push(...rects);else addElementRect(element);
        }catch(_){addElementRect(element);}
      };

      // Measure the complete painted Scene. Previously only the main text or
      // frame participated in stack placement, so subtext and foreground
      // images could occupy the landing space reserved for the next Scene.
      const boardPost=node.querySelector(':scope > .sp-web-board-post');
      const chatRow=node.querySelector(':scope > .sp-chat-row');
      if(boardPost){
        // Board text is nested inside the post. Measure the complete post so
        // long responses reserve their real height before the next Scene lands.
        addElementRect(boardPost);
      }else if(chatRow){
        addElementRect(chatRow);
      }else{
        if(frame)addElementRect(frame);else addTextRects(text);
        addTextRects(node.querySelector(':scope > .sp-subtext'));
        addElementRect(node.querySelector(':scope > .sp-sound-mark'));
      }
      addElementRect(node.querySelector(':scope > .sp-scene-image > .sp-scene-image-media')||node.querySelector(':scope > .sp-scene-image'));
      if(contentRects.length){
        inkLeft=Math.min(...contentRects.map(rect=>rect.left))-nodeRect.left;
        inkRight=Math.max(...contentRects.map(rect=>rect.right))-nodeRect.left;
        inkTop=Math.min(...contentRects.map(rect=>rect.top))-nodeRect.top;
        inkBottom=Math.max(...contentRects.map(rect=>rect.bottom))-nodeRect.top;
      }
      const inkHeight=Math.max(1,inkBottom-inkTop);
      const height=vertical?Math.min(boxHeight,Math.max(48,Math.min((stageRect.height/this._layoutScale())*.52,inkHeight+8))):boxHeight;
      node.classList.remove('sp-layout-measuring');
      return {height,inkLeft,inkRight,inkTop,inkBottom,inkCenterX:(inkLeft+inkRight)/2,inkCenterY:(inkTop+inkBottom)/2};
    }

    _framePosition(scene) {
      const common=scene?.presentation?.text?.position||scene?.presentation?.frame?.position||{};
      // V7: one normalized text coordinate system across phone/tablet/PC.
      const source=common;
      const preset=String(source.preset||'auto');
      const presets={
        'top-left':[.18,.18],top:[.5,.18],'top-right':[.82,.18],
        left:[.18,.5],center:[.5,.5],right:[.82,.5],
        'bottom-left':[.18,.82],bottom:[.5,.82],'bottom-right':[.82,.82]
      };
      if(preset==='custom'){
        const x=Number(source.x),y=Number(source.y);
        // Free custom placement for oversized / rotated effect text.
        return {preset,x:Number.isFinite(x)?Math.max(-.35,Math.min(1.35,x)):.5,y:Number.isFinite(y)?Math.max(-.35,Math.min(1.35,y)):.5};
      }
      if(presets[preset])return {preset,x:presets[preset][0],y:presets[preset][1]};
      return {preset:'auto'};
    }

    _textPlacementArea(stageWidth) {
      // Match the Studio tablet preview. Keep the stage and background full width.
      const width=Math.min(stageWidth,768);
      return {left:(stageWidth-width)/2,width};
    }

    _customPositionTransform(item, position, stageWidth, stageHeight, margin) {
      const placement=this._textPlacementArea(stageWidth);
      const contentWidth=Math.max(1,item.node.clientWidth||item.node.getBoundingClientRect().width);
      const contentLeft=Math.max(0,(stageWidth-contentWidth)/2);
      const width=item.inkRight-item.inkLeft,height=item.inkBottom-item.inkTop;
      // Custom means custom: do not force the glyph box back inside the viewport.
      // A broad safety bound still keeps a lost element recoverable in Studio.
      const centerX=placement.left+placement.width*clamp(position.x,-.35,1.35);
      const centerY=Math.max(-stageHeight*.35,Math.min(stageHeight*1.35,stageHeight*position.y));
      return {x:centerX-contentLeft-item.inkCenterX,y:centerY-item.inkCenterY};
    }

    _measureCarriedOverlayPositions(metrics, sceneEntries, stageWidth, stageHeight, focusY, extraGap = 0) {
      const margin=stageWidth<=600?10:16;
      const positions=metrics.map(item=>{
        const position=this._framePosition(item.scene);
        let x=0,y=focusY-item.inkCenterY-(item.scene.type==='dialogue'?12:0);
        if(position.preset!=='auto'){
          ({x,y}=this._customPositionTransform(item,position,stageWidth,stageHeight,margin));
        }
        return {x,y};
      });
      const groups=[];
      metrics.forEach((item,i)=>{const attach=i>0&&(item.scene?.presentation?.display||'stack')==='overlay';if(attach&&groups.length)groups[groups.length-1].push(i);else groups.push([i]);});
      const bounds=indices=>{const left=Math.min(...indices.map(i=>positions[i].x+metrics[i].inkLeft)),right=Math.max(...indices.map(i=>positions[i].x+metrics[i].inkRight)),top=Math.min(...indices.map(i=>positions[i].y+metrics[i].inkTop)),bottom=Math.max(...indices.map(i=>positions[i].y+metrics[i].inkBottom));return {left,right,top,bottom,centerX:(left+right)/2,centerY:(top+bottom)/2};};
      for(let g=groups.length-2;g>=0;g-=1){
        const current=groups[g],next=groups[g+1],currentBounds=bounds(current),nextBounds=bounds(next),currentLast=metrics[current[current.length-1]],nextFirst=metrics[next[0]],flow=nextFirst.scene?.presentation?.flow==='horizontal'?'horizontal':'vertical';
        let dx=0,dy=0;
        if(flow==='horizontal'){const gap=Math.max(this._sceneGap(currentLast.scene,nextFirst.scene),this._textPlacementArea(stageWidth).width*.09)+extraGap,verticalReading=nextFirst.scene?.presentation?.text?.writingMode==='vertical-rl';dx=verticalReading?nextBounds.right+gap-currentBounds.left:nextBounds.left-gap-currentBounds.right;dy=nextBounds.centerY-currentBounds.centerY;}
        else{const eitherVertical=currentLast.scene?.presentation?.text?.writingMode==='vertical-rl'||nextFirst.scene?.presentation?.text?.writingMode==='vertical-rl',gap=this._sceneGap(currentLast.scene,nextFirst.scene)+(eitherVertical?Math.max(28,Math.min(56,stageHeight*.05)):0)+extraGap;dx=0;dy=nextBounds.top-gap-currentBounds.bottom;}
        current.forEach(i=>{positions[i].x+=dx;positions[i].y+=dy;});
      }
      metrics.forEach((item,i)=>{item.node.style.visibility='';item.node.style.zIndex=String(20+i);});
      return metrics.map((item,i)=>({...item,...positions[i]}));
    }

    _measureScenePositions(nodes, sceneEntries, extraGap = 0) {
      if (!nodes.length) return [];
      const stageRect = this.els.stage.getBoundingClientRect();
      const stageHeight = Math.max(1,this.els.stage.clientHeight||stageRect.height/this._layoutScale());
      const stageWidth = Math.max(1,this.els.stage.clientWidth||stageRect.width);
      const focusRatio = stageWidth <= 600 ? this.options.focusYMobile : this.options.focusYDesktop;
      const focusY = stageHeight * focusRatio;

      const metrics = nodes.map((node, i) => ({
        node,
        scene: sceneEntries[i].scene,
        index: sceneEntries[i].index,
        ...this._measureSceneGeometry(node,stageRect)
      }));
      metrics.forEach(item=>{item.node.style.visibility='';item.node.style.zIndex='';});

      if(metrics.some((item,i)=>i>0&&(item.scene?.presentation?.display||'stack')==='overlay')){
        return this._measureCarriedOverlayPositions(metrics,sceneEntries,stageWidth,stageHeight,focusY,extraGap);
      }

      const newest = metrics[metrics.length - 1];
      let newestTop = focusY - newest.inkCenterY;
      if (newest.scene.type === 'dialogue') newestTop -= 12;

      const positions = new Array(metrics.length);
      positions[metrics.length - 1] = {x:0,y:newestTop};

      for (let i = metrics.length - 2; i >= 0; i -= 1) {
        const current = metrics[i];
        const next = metrics[i + 1];
        const nextPosition=positions[i+1];
        const flow=next.scene?.presentation?.flow==='horizontal'?'horizontal':'vertical';
        const eitherVertical=current.scene?.presentation?.text?.writingMode==='vertical-rl'||next.scene?.presentation?.text?.writingMode==='vertical-rl';
        if(flow==='horizontal'){
          const gap=Math.max(this._sceneGap(current.scene,next.scene),this._textPlacementArea(stageWidth).width*.09)+extraGap;
          const verticalReading=next.scene?.presentation?.text?.writingMode==='vertical-rl';
          positions[i]={
            x:verticalReading
              ? nextPosition.x+next.inkRight+gap-current.inkLeft
              : nextPosition.x+next.inkLeft-gap-current.inkRight,
            y:nextPosition.y+next.inkCenterY-current.inkCenterY
          };
        }else{
          const verticalGap=eitherVertical?Math.max(28,Math.min(56,stageHeight*.05)):0;
          const gap=this._sceneGap(current.scene,next.scene)+verticalGap+extraGap;
          const ownPosition=this._framePosition(current.scene);
          const ownX=ownPosition.preset==='auto'?0:this._customPositionTransform(current,ownPosition,stageWidth,stageHeight,stageWidth<=600?10:16).x;
          positions[i]={x:ownX,y:nextPosition.y+next.inkTop-gap-current.inkBottom};
        }
      }

      const currentFrame=newest.node.querySelector('.sp-handdrawn-frame');
      if(currentFrame&&metrics.length>1)metrics.slice(0,-2).forEach(item=>{item.node.style.visibility='hidden';});
      if(currentFrame&&metrics.length>1&&this._framePosition(newest.scene).preset==='auto'){
        const previous=metrics[metrics.length-2];
        const previousFrame=previous.node.querySelector('.sp-handdrawn-frame');
        if(previousFrame){
          const flow=newest.scene?.presentation?.flow==='horizontal'?'horizontal':'vertical';
          const gap=stageWidth<=600?14:24;
          const currentWidth=newest.inkRight-newest.inkLeft;
          const previousWidth=previous.inkRight-previous.inkLeft;
          const currentHeight=newest.inkBottom-newest.inkTop;
          const previousHeight=previous.inkBottom-previous.inkTop;
          const availableWidth=Math.max(1,newest.node.clientWidth||newest.node.getBoundingClientRect().width/this._layoutScale());
          const availableHeight=stageHeight*.86;
          const margin=stageWidth<=600?10:16;
          previous.node.style.visibility='';
          previous.node.style.zIndex='20';
          newest.node.style.zIndex='30';
          if(flow==='horizontal'){
            const verticalReading=newest.scene?.presentation?.text?.writingMode==='vertical-rl';
            const fits=currentWidth+previousWidth+gap<=availableWidth-margin*2;
            const groupWidth=currentWidth+previousWidth+gap;
            const groupLeft=(availableWidth-groupWidth)/2;
            const currentLeft=fits?(verticalReading?groupLeft:groupLeft+previousWidth+gap):(verticalReading?margin:availableWidth-margin-currentWidth);
            const previousLeft=fits?(verticalReading?groupLeft+currentWidth+gap:groupLeft):(verticalReading?availableWidth-margin-previousWidth:margin);
            const centerY=stageHeight*.48;
            positions[metrics.length-1]={x:currentLeft-newest.inkLeft,y:centerY-newest.inkCenterY};
            positions[metrics.length-2]={x:previousLeft-previous.inkLeft,y:centerY-previous.inkCenterY};
          }else{
            const fits=currentHeight+previousHeight+gap<=availableHeight;
            const groupHeight=currentHeight+previousHeight+gap;
            const groupTop=(stageHeight-groupHeight)/2;
            const previousTop=fits?groupTop:margin;
            const currentTop=fits?groupTop+previousHeight+gap:stageHeight-margin-currentHeight;
            positions[metrics.length-2]={x:availableWidth/2-previous.inkCenterX,y:previousTop-previous.inkTop};
            positions[metrics.length-1]={x:availableWidth/2-newest.inkCenterX,y:currentTop-newest.inkTop};
          }
        }
      }

      metrics.forEach((item,i)=>{
        if(i!==metrics.length-1)return;
        if(!item.node.querySelector(':scope > .sp-text, :scope > .sp-handdrawn-frame'))return;
        const position=this._framePosition(item.scene);
        if(position.preset==='auto')return;
        const margin=stageWidth<=600?10:16;
        positions[i]=this._customPositionTransform(item,position,stageWidth,stageHeight,margin);
      });

      if(currentFrame&&metrics.length>1){
        const previous=metrics[metrics.length-2],previousFrame=previous.node.querySelector('.sp-handdrawn-frame');
        previous.node.style.zIndex='20';newest.node.style.zIndex='30';
        if(previousFrame&&this._framePosition(newest.scene).preset!=='auto'&&this._framePosition(previous.scene).preset==='auto'){
          const availableWidth=Math.max(1,newest.node.clientWidth||newest.node.getBoundingClientRect().width/this._layoutScale()),margin=stageWidth<=600?10:16,flow=newest.scene?.presentation?.flow==='horizontal'?'horizontal':'vertical';
          if(flow==='horizontal'){
            const verticalReading=newest.scene?.presentation?.text?.writingMode==='vertical-rl',previousWidth=previous.inkRight-previous.inkLeft,previousLeft=verticalReading?availableWidth-margin-previousWidth:margin;
            positions[metrics.length-2]={x:previousLeft-previous.inkLeft,y:positions[metrics.length-1].y+newest.inkCenterY-previous.inkCenterY};
          }else positions[metrics.length-2]={x:availableWidth/2-previous.inkCenterX,y:margin-previous.inkTop};
        }
      }

      return metrics.map((item, i) => ({ ...item, ...positions[i] }));
    }

    _positionSceneNodes(nodes, sceneEntries, extraGap = 0) {
      const measured = this._measureScenePositions(nodes, sceneEntries, extraGap);
      measured.forEach(({ node, x, y }) => {
        node.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
      });
      return measured;
    }

    _positionOverlayNodes(nodes, sceneEntries) {
      if (!nodes.length) return [];
      const stageRect = this.els.stage.getBoundingClientRect();
      const stageWidth=Math.max(1,this.els.stage.clientWidth||stageRect.width),stageHeight=Math.max(1,this.els.stage.clientHeight||stageRect.height);
      const focusY = stageHeight * (stageWidth <= 520 ? .48 : .46);
      return nodes.map((node, i) => {
        const anchor=node._spOverlayAnchor;
        if(anchor&&anchor.width===stageWidth&&anchor.height===stageHeight){
          node.style.zIndex=String(20+i);
          return {node,scene:sceneEntries[i]?.scene,x:anchor.x,y:anchor.y};
        }
        delete node._spOverlayAnchor;
        const geometry=this._measureSceneGeometry(node,stageRect);
        const position=node.querySelector(':scope > .sp-text, :scope > .sp-handdrawn-frame')?this._framePosition(sceneEntries[i]?.scene):{preset:'auto'};
        let x=0,y=focusY-geometry.height/2;
        if(position.preset!=='auto'){
          ({x,y}=this._customPositionTransform({...geometry,node},position,stageWidth,stageHeight,stageWidth<=600?10:16));
        }
        node.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
        node.style.zIndex = String(20 + i);
        return { node, scene: sceneEntries[i]?.scene, x, y, height: geometry.height };
      });
    }

    _updateSceneAges(nodes, sceneEntries) {
      nodes.forEach((node, i) => {
        const distance = sceneEntries.length - 1 - i;
        node.dataset.age = String(distance);
        // Group only messages present in this stack; a solo/jump starts with an avatar.
        node.dataset.chatContinuation = String(i>0 && this._chatContinues(sceneEntries[i-1]?.scene, sceneEntries[i]?.scene));
        node.classList.toggle('is-active', distance === 0);
        if (distance > 0) node.classList.add('is-visible');
      });
    }


    _renderStackWithBreathing(visible, active) {
      const epoch=this._simultaneousEpoch;
      const isCurrent=()=>!this.destroyed&&epoch===this._simultaneousEpoch;
      const oldById = new Map(
        [...this.els.scenes.querySelectorAll('.sp-scene')].map((node) => [node.dataset.sceneId, node])
      );
      const nodes = [];
      let newestCreated = null;

      visible.forEach(({ scene, index }) => {
        let node = oldById.get(scene.id);
        if (node) {
          oldById.delete(scene.id);
        } else {
          node = this._sceneNode(scene, index === this.index, this.index - index);
          node.classList.add('entering');
          newestCreated = node;
        }
        nodes.push(node);
        if(node.parentNode!==this.els.scenes)this.els.scenes.appendChild(node);
      });

      oldById.forEach((node) => {
        node.classList.add('sp-layout-leaving');
        this._layoutTimeout(() => node.remove(), 430);
      });

      this._updateSceneAges(nodes, visible);

      const incomingStill = newestCreated?.dataset.entryMotion === 'still';

      // `still` is intentionally a different layout path, not a variation of the
      // Jump/Shino landing. The incoming Scene is pinned to its FINAL coordinate
      // before it is ever revealed; only older Scene nodes are allowed to travel.
      // This avoids even a single painted frame at the stage origin.
      if (incomingStill) {
        const final = this._measureScenePositions(nodes, visible, 0);
        const newestMetric = final[final.length - 1];
        if (newestMetric) {
          newestCreated.style.transition = 'none';
          newestCreated.style.transform = `translate3d(${Math.round(newestMetric.x)}px,${Math.round(newestMetric.y)}px,0)`;
          newestCreated.style.opacity = '0';
          newestCreated.style.filter = 'none';
        }

        requestAnimationFrame(() => {
          if(!isCurrent())return;
          // Previous text may still move into its new stack position. The incoming
          // still Scene is deliberately excluded from every geometry transition.
          final.forEach(({node,x,y}) => {
            if (node === newestCreated) return;
            node.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
          });

          if (newestCreated) {
            newestCreated.classList.remove('entering');
            newestCreated.classList.add('is-visible');
            // Restore normal opacity without introducing container movement.
            newestCreated.style.opacity = '';
            newestCreated.style.filter = '';
            this._activatePresentation(active, newestCreated);
          }
          // Keep transition disabled for this entrance frame, then hand future
          // stack movement back to the normal Scene transition rules.
          requestAnimationFrame(() => {
            if(!isCurrent())return;
            if (newestCreated) newestCreated.style.transition = '';
          });
          this._scheduleAuto();
        });
        return;
      }

      // IMPORTANT: faithful Jump/Shino ordering for normal `flow` entrances.
      // Leave the new Scene in its CSS entering position for one painted frame.
      // Without this frame, the incoming Scene has almost no travel distance.
      requestAnimationFrame(() => {
        if(!isCurrent())return;
        this.host.classList.remove('sp-whitespace-exhale');
        this.host.classList.add('sp-whitespace-inhale');

        // Phase 1: move existing Scenes toward the expanded whitespace layout.
        if ((active?.presentation?.display || 'stack') === 'overlay') this._positionOverlayNodes(nodes, visible);
        else this._positionSceneNodes(nodes, visible, this.options.whitespaceBreath);

        // Jump/Shino wait two frames before retargeting to the final geometry.
        requestAnimationFrame(() => {
          if(!isCurrent())return;
          requestAnimationFrame(() => {
            this.host.classList.remove('sp-whitespace-inhale');
            this.host.classList.add('sp-whitespace-exhale');

            // Same transform clock for both previous and current text.
            if ((active?.presentation?.display || 'stack') === 'overlay') this._positionOverlayNodes(nodes, visible);
            else this._positionSceneNodes(nodes, visible, 0);

            const newest = newestCreated || nodes[nodes.length - 1];
            if (newest) {
              newest.classList.remove('entering');
              newest.classList.add('is-visible');
              this._activatePresentation(active, newest);
            }

            this._layoutTimeout(() => this.host.classList.remove('sp-whitespace-exhale'), 860);
            this._scheduleAuto();
          });
        });
      });
    }


    // Phase 8-C-5A: independent environment layer; bounded procedural flame field.
    // 8-C-5A-4: bounded projectile volley, perspective and impact controls.
    _stopSceneProjectile(){const stop=this._spProjectileStop;this._spProjectileStop=null;if(stop)stop();}
    _syncSceneProjectile(animate=true){
      this._stopSceneProjectile();
      const item=this.document?.scenes?.[this.index]?.presentation?.projectile,stage=this.els?.stage;
      if(!stage||item?.kind!=='fireball')return;
      const n=(key,d,min,max)=>typeof item[key]==='number'&&Number.isFinite(item[key])?Math.max(min,Math.min(max,item[key])):d;
      const sx=n('x',15,0,100)/100,sy=n('y',75,0,100)/100,ex=n('targetX',85,0,100)/100,ey=n('targetY',35,0,100)/100;
      const size=n('size',14,1,60)/100,tail=n('tail',75,0,100)/100,arc=n('arc',0,-100,100)/100,opacity=n('opacity',100,0,100)/100;
      const delay=n('delay',0,0,30)*1000,flight=n('flight',.8,.1,15)*1000,charge=n('charge',.3,0,5)*1000,impact=item.impact===false?0:n('impactTime',.65,.1,3)*1000;
      const endSize=n('endSize',size*100,1,60)/100,accel=n('acceleration',0,-95,95)/100,count=Math.round(n('count',1,1,12)),interval=n('interval',.2,.05,5)*1000,spread=n('spread',0,0,100)/100,impactScale=n('impactScale',100,0,300)/100;
      const colors={orange:['255,250,205','255,164,35','235,52,7'],blue:['230,253,255','65,188,255','26,69,235'],violet:['255,232,255','207,95,255','105,22,201']}[item.tone]||['255,250,205','255,164,35','235,52,7'];
      const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      const host=document.createElement('div'),canvas=document.createElement('canvas');host.className='sp-scene-projectile';host.setAttribute('aria-hidden','true');
      Object.assign(host.style,{position:'absolute',inset:'0',overflow:'hidden',pointerEvents:'none',zIndex:item.front?'83':'auto'});Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%'});host.append(canvas);
      const ctx=canvas.getContext('2d');if(!ctx)return;
      if(item.front)stage.append(host);else stage.insertBefore(host,this.els.scenes?.parentNode===stage?this.els.scenes:stage.firstChild);
      let raf=0,timer=0,endTimer=0,stopped=false,start=0,last=-Infinity;
      const stop=()=>{if(stopped)return;stopped=true;cancelAnimationFrame(raf);clearTimeout(timer);clearTimeout(endTimer);host.remove();canvas.width=canvas.height=1;};this._spProjectileStop=stop;
      const draw=elapsed=>{
        const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;const scale=Math.min(1,640/Math.max(w,h)),W=Math.max(1,Math.round(w*scale)),H=Math.max(1,Math.round(h*scale));if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}ctx.clearRect(0,0,W,H);
        const short=Math.min(W,H),t=elapsed/1000, radius=p=>short*(size+(endSize-size)*p)*.5;
        const glow=(x,y,rx,ry,a)=>{if(a<=0||rx<=0||ry<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${colors[0]},${a})`);g.addColorStop(.28,`rgba(${colors[1]},${a*.9})`);g.addColorStop(.66,`rgba(${colors[2]},${a*.48})`);g.addColorStop(1,`rgba(${colors[2]},0)`);ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();};
        ctx.globalCompositeOperation='source-over';
        for(let shot=0;shot<count;shot++){
          const local=elapsed-charge-shot*interval;if(local<0&&(shot!==0||elapsed>=charge))continue;if(local>=flight+impact)continue;
          const angle=shot*2.399963229728653,dist=shot===0?0:short*spread*Math.sqrt(shot/Math.max(1,count-1));
          const tx=Math.max(0,Math.min(W,W*ex+Math.cos(angle)*dist)),ty=Math.max(0,Math.min(H,H*ey+Math.sin(angle)*dist));
          const point=p=>[W*sx+(tx-W*sx)*p,H*sy+(ty-H*sy)*p-H*arc*.5*4*p*(1-p)];
          const u=Math.max(0,Math.min(1,local/flight)),p=u+accel*u*(u-1),[x,y]=point(p),r=radius(p);
        if(local<flight){
          const growth=local<0?Math.max(.1,elapsed/Math.max(1,charge)):1;
          if(tail&&p>0){const samples=count>4?12:24;for(let i=samples;i>=1;i--){const q=p-i/samples*Math.min(p,.38*tail),[tx,ty]=point(q),f=i/samples,rr=radius(q),wiggle=Math.sin(i*2.3+t*19)*rr*f*.32;glow(tx+wiggle,ty+Math.cos(i*1.7+t*13)*rr*f*.25,rr*(1.3-f*.8),rr*(1.1-f*.7),opacity*(1-f)*tail*.55);}}
          glow(x,y,r*2.1*growth,r*2.1*growth,opacity*.48);
          for(let i=0;i<9;i++){const a=i*2.4+t*5,rr=r*(.28+.17*Math.sin(t*9+i*3));glow(x+Math.cos(a)*rr*growth,y+Math.sin(a)*rr*growth,r*growth*(.65+.18*Math.sin(i+t*11)),r*growth*.8,opacity*.73);}
          glow(x,y,r*.75*growth,r*.75*growth,opacity);
        }else if(impact&&impactScale){const f=Math.max(0,Math.min(1,(local-flight)/impact)),a=(1-f)*opacity,ir=r*impactScale;glow(x,y,ir*(1+f*4),ir*(1+f*4),a*.85);for(let i=0;i<(count>4?12:24);i++){const ang=i*2.39996,dist=ir*(.5+f*(2+i%5*.65));glow(x+Math.cos(ang)*dist,y+Math.sin(ang)*dist,ir*(.38-f*.24),ir*(.38-f*.24),a*.8);}}
        }
      };
      const total=charge+(count-1)*interval+flight+impact;
      const loop=now=>{if(stopped)return;if(!host.isConnected||now-start>=total){stop();return;}if(now-last>=1000/30){last=now;draw(now-start);}raf=requestAnimationFrame(loop);};
      if(!animate||reduced){stop();return;}
      const begin=()=>{if(stopped||!host.isConnected){stop();return;}start=performance.now();draw(0);raf=requestAnimationFrame(loop);endTimer=setTimeout(stop,total+100);};if(delay)timer=setTimeout(begin,delay);else begin();
    }

    _stopSceneEnvironment() {
      const stop=this._spEnvironmentStop;this._spEnvironmentStop=null;this._spEnvironmentRun=null;if(stop)stop();
    }
    _resolveSceneEnvironmentSource(index=this.index) {
      const scenes=this.document?.scenes||[];
      for(let i=index;i>=0;i--){
        const p=scenes[i]?.presentation;
        if(p?.environmentFlow==='stop')return null;
        if(['fire','water'].includes(p?.environment?.kind))return i===index||p.environmentFlow==='carry'?{index:i,item:p.environment,carry:p.environmentFlow==='carry'}:null;
      }return null;
    }
    _syncSceneEnvironment(animate=true) {
      const source=this._resolveSceneEnvironmentSource(),run=this._spEnvironmentRun;
      if(source?.carry&&run?.carry&&run.document===this.document&&run.index===source.index&&run.animate===animate&&this._audioRenderMode==='advance')return;
      this._stopSceneEnvironment();if(!source||!this.els?.stage)return;
      this._spEnvironmentRun={document:this.document,index:source.index,carry:source.carry,animate};
      const item=source.item,stage=this.els.stage;
      const water=item.kind==='water';
      const style=['ink','neon','soft'].includes(item.style)?item.style:'classic';
      const present=(image)=>{if(style!=='classic'){const d=image.data;for(let j=0;j<d.length;j+=4){if(!d[j+3])continue;const l=.2126*d[j]+.7152*d[j+1]+.0722*d[j+2];for(let c=0;c<3;c++){const v=d[j+c];d[j+c]=style==='ink'?Math.round((v*.65+l*.35)/64)*64:style==='neon'?Math.min(255,v*1.22+18):v*.55+l*.2+48;}if(style==='soft')d[j+3]*=.65;}}ctx.putImageData(image,0,0);};
      const num=(v,d,lo,hi)=>typeof v==='number'&&Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):d;
      const mode=['pillar','ground','screen','campfire','scatter','floating','aura','jet'].includes(item.mode)?item.mode:'ground';
      const tone=['orange','blue','violet','dark'].includes(item.tone)?item.tone:'orange';
      const opacity=num(item.opacity,85,0,100)/100;if(!opacity)return;
      const cx=num(item.x,50,0,100)/100,base=num(item.y,100,0,100)/100;
      const authoredWidth=num(item.width,mode==='pillar'?35:100,5,200)/100,height=num(item.height,mode==='screen'?100:mode==='pillar'?65:35,5,150)/100;
      const speed=num(item.speed,100,1,300)/100,turbulence=num(item.turbulence,65,0,100)/100;
      const delay=num(item.delay,0,0,30)*1000,duration=num(item.duration,0,0,120)*1000,fade=num(item.fade,0.5,0,5)*1000;
      const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      const host=document.createElement('div'),canvas=document.createElement('canvas');host.className='sp-scene-environment';host.setAttribute('aria-hidden','true');
      Object.assign(host.style,{position:'absolute',inset:'0',overflow:'hidden',pointerEvents:'none',zIndex:item.front?'82':'auto',visibility:'hidden'});
      Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});host.append(canvas);
      const ctx=canvas.getContext('2d');if(!ctx)return;
      if(item.front)stage.append(host);else stage.insertBefore(host,this.els.scenes?.parentNode===stage?this.els.scenes:stage.firstChild);
      // Low resolution field, smooth hardware scaling, fixed memory and 24 fps cap.
      const palette={orange:[[57,8,2],[198,31,4],[255,115,8],[255,211,61],[255,251,206]],blue:[[5,13,55],[17,56,180],[30,150,255],[118,226,255],[226,252,255]],violet:[[32,3,50],[96,12,158],[184,45,239],[235,128,255],[255,230,255]],dark:[[8,5,13],[28,13,40],[66,27,80],[130,45,139],[222,105,230]]}[tone];
      const table=new Float32Array(4096);let seed=71391;for(let i=0;i<table.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;table[i]=seed/4294967296;}
      const hash=(u,v)=>table[(Math.imul(u,374761393)^Math.imul(v,668265263))&4095];
      const noise=(x,y)=>{const ix=Math.floor(x),iy=Math.floor(y);let a=x-ix,b=y-iy;a=a*a*(3-2*a);b=b*b*(3-2*b);const at=hash;const p=at(ix,iy),q=at(ix,iy+1);return p+(at(ix+1,iy)-p)*a+(q+(at(ix+1,iy+1)-q)*a-p-(at(ix+1,iy)-p)*a)*b;};
      const clamp=v=>Math.max(0,Math.min(1,v));
      // Phase 8-C-5A-6: root treatment is independent of the fire shape.
      const rootMode=['flat','soft','wavy','taper'].includes(item.fireRoot)?item.fireRoot:(mode==='jet'?'taper':'flat');
      const rootAlpha=(u,v,t)=>{
        if(rootMode==='flat')return 1;
        if(rootMode==='soft')return clamp(v/.19);
        if(rootMode==='wavy')return clamp((v-(.045+.05*noise(u*6,t*1.5)))/.12);
        return clamp(v/.16)*clamp((.13+v*3.5-Math.abs(u))*5);
      };
      const fixedAspect=!water&&(item.fireWidthBasis==='aspect'||(item.fireWidthBasis!=='screen'&&['pillar','campfire','floating','aura','jet'].includes(mode)));
      const fireRise=num(item.fireRise,.8,0,10)*1000;
      const centeredFire=!water&&(mode==='floating'||mode==='aura');
      const auraThickness=num(item.auraThickness,30,5,95)/100;
      const auraPadding=num(item.auraPadding,10,0,45)/100;
      const auraGlow=num(item.auraGlow,45,0,100)/100;
      // Stable authored fire points: no per-frame randomness or extra canvases.
      const pointFire=!water&&(mode==='campfire'||mode==='scatter');
      const pointCount=mode==='scatter'?Math.round(num(item.fireCount,8,1,24)):1;
      const pointSize=num(item.fireSize,28,5,100)/100,variation=num(item.fireVariation,45,0,100)/100;
      const ignition=num(item.fireIgnition,0,0,10)*1000,gap=num(item.fireInterval,0,0,5)*1000,extinguish=num(item.fireExtinguish,0,0,10)*1000;
      let pointSeed=Math.round(num(item.fireSeed,1,1,99999));
      const random=()=>{pointSeed=(Math.imul(pointSeed,1664525)+1013904223)>>>0;return pointSeed/4294967296;};
      const points=pointFire?Array.from({length:pointCount},(_,i)=>{
        const factor=1+(random()*2-1)*variation*.8;
        const pw=mode==='campfire'?authoredWidth:Math.min(authoredWidth,authoredWidth*pointSize*factor),ph=mode==='campfire'?height:Math.min(height,height*pointSize*factor);
        const px=mode==='campfire'?cx:cx+(random()-.5)*Math.max(0,authoredWidth-pw),py=mode==='campfire'?base:base-random()*Math.max(0,height-ph*1.25);
        return {x:px,y:py,w:pw,h:ph,offset:i*gap,phase:random()*40};
      }):[];
      let raf=0,timer=0,endTimer=0,stopped=false,startAt=0,last=-Infinity,image=null;
      const stop=()=>{if(stopped)return;stopped=true;clearTimeout(timer);clearTimeout(endTimer);cancelAnimationFrame(raf);host.remove();canvas.width=canvas.height=1;image=null;};this._spEnvironmentStop=stop;
      const draw=now=>{
        const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
        const scale=Math.min(1,(water?280:140)/Math.max(w,h)),W=Math.max(1,Math.round(w*scale)),H=Math.max(1,Math.round(h*scale));
        if(!image||canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;image=ctx.createImageData(W,H);}
        const elapsed=Math.max(0,now-startAt),t=reduced||!animate?1.3:elapsed/1000*speed;
        const gain=animate?Math.min(1,fade?elapsed/fade:1,duration&&fade?Math.max(0,(duration-elapsed)/fade):1):1;
        const data=image.data;data.fill(0);
        // Local fire uses a portrait-reference width relative to stage height.
        // Ground and water retain screen-relative width by default.
        const widthFactor=fixedAspect?h*9/(16*w):1;
        const fullWidth=authoredWidth*widthFactor;
        const growth=water||pointFire||!animate||reduced||!fireRise?1:clamp(elapsed/fireRise);
        if(growth<=0){present(image);return;}
        const eased=1-Math.pow(1-growth,2);
        const width=fullWidth*(.25+.75*Math.sqrt(eased));
        const grownHeight=height*(.04+.96*eased);
        if(water){
          const rise=num(item.rise,2,0,30)*1000;
          const initial=num(item.startLevel,0,0,150)/100;
          const progress=(!animate||reduced||!rise)?1:clamp(elapsed/rise);
          const level=item.mode==='flood'?initial+(height-initial)*progress:height;
          const wave=num(item.wave,35,0,100)/100, foam=num(item.foam,65,0,100)/100;
          const colors=({ocean:[[17,70,119],[35,164,211],[205,247,255]],clear:[[13,112,133],[63,207,220],[222,255,252]],murky:[[59,66,42],[126,135,79],[222,220,170]],magic:[[53,30,126],[119,96,238],[229,224,255]]})[item.tone]||[[17,70,119],[35,164,211],[205,247,255]];
          if(level<=0){present(image);return;}
          for(let i=0;i<W;i++){
            const x=(i+.5)/W,u=(x-cx)/width*2;if(Math.abs(u)>1)continue;
            // Fade only at an authored boundary inside the viewport, not at the screen edge.
            const left=cx-width/2,right=cx+width/2;
            const edge=Math.min(left>0?clamp((x-left)*32/width):1,right<1?clamp((right-x)*32/width):1),amp=Math.min(level*.35,.035*wave);
            const surface=base-level+amp*(Math.sin(x*18-t*2.3)+.46*Math.sin(x*43+t*1.6)+.18*Math.sin(x*91-t*3));
            for(let j=Math.max(0,Math.floor(surface*H));j<Math.min(H,Math.ceil(base*H));j++){
              const y=(j+.5)/H,depth=y-surface;if(depth<0)continue;
              const d=clamp(depth/Math.max(.02,level)),rim=Math.exp(-depth*H*.65)*foam;
              const ripple=Math.pow(Math.max(0,Math.sin(y*115+x*8+Math.sin(x*19-t)*1.8-t*3)),10)*Math.pow(Math.max(0,Math.sin(x*32+y*15+t)),2)*.22;
              const shimmer=(noise(x*15+t*.25,y*18-t*.7)-.5)*.12;
              const mix=clamp(.8-d*.65+shimmer),white=clamp(rim*.95+ripple*(1-d)*foam);
              const idx=(j*W+i)*4;for(let c=0;c<3;c++){const col=colors[0][c]+(colors[1][c]-colors[0][c])*mix;data[idx+c]=col+(colors[2][c]-col)*white;}
              data[idx+3]=Math.round(255*opacity*gain*edge*clamp(depth*H+0.3)*(.55+.35*d+.1*rim));
            }
          }present(image);return;
        }
        // Centered shapes use an elliptical field rather than a clipped ground plane.
        // The inner aura stays transparent; dimensions refer to the outer guide.
        if(centeredFire){
          const minX=Math.max(0,Math.floor((cx-width/2)*W)),maxX=Math.min(W,Math.ceil((cx+width/2)*W));
          const minY=Math.max(0,Math.floor((base-grownHeight/2)*H)),maxY=Math.min(H,Math.ceil((base+grownHeight/2)*H));
          for(let j=minY;j<maxY;j++)for(let i=minX;i<maxX;i++){
            const u=((i+.5)/W-cx)*2/width,v=((j+.5)/H-base)*2/grownHeight;
            const r=Math.hypot(u,v);if(r>=1)continue;
            const n=noise(u*4,v*5+t*2.2)*.6+noise(u*9,v*11+t*4.3)*.28+noise(u*19,v*23+t*7)*.12;
            const wobble=(n-.5)*turbulence*.26;
            const outer=clamp((.91+wobble-r)*8)*clamp((1-r)*10);
            let field,alpha;
            if(mode==='aura'){
              const inner=Math.min(.9,Math.max(.04,.9-auraThickness+auraPadding));
              const ring=clamp((r-inner-wobble*.45)*12)*outer;
              const core=clamp(1-Math.abs(r-(inner+.91)/2)/Math.max(.06,(.91-inner)*.55));
              field=clamp(core*.8+n*.6-.12);alpha=ring*clamp(.35+n*.9);
              alpha=Math.max(alpha,outer*clamp((r-inner+.07)*8)*auraGlow*.22);
            }else{
              field=clamp((1-r)*.85+(n-.4)*.8);alpha=outer*clamp(field*3.1);
            }
            const heat=clamp(field*1.15)*4,k=Math.min(3,Math.floor(heat)),f=heat-k,idx=(j*W+i)*4;
            for(let c=0;c<3;c++)data[idx+c]=palette[k][c]+(palette[k+1][c]-palette[k][c])*f;
            data[idx+3]=Math.round(255*alpha*opacity*gain*eased);
          }
          present(image);return;
        }
        if(pointFire){
          for(const p of points){
            const age=elapsed-p.offset;if(animate&&!reduced&&age<0)continue;
            const grow=!animate||reduced||!ignition?1:clamp(age/ignition);
            const die=animate&&!reduced&&duration&&extinguish?clamp((duration-elapsed)/extinguish):1;
            const strength=grow*die;if(strength<=.001)continue;
            const ph=p.h*(.12+.88*strength),pw=p.w*widthFactor*(.25+.75*Math.sqrt(strength)),pt=t+p.phase,px=cx+(p.x-cx)*widthFactor;
            const minX=Math.max(0,Math.floor((px-pw*.75)*W)),maxX=Math.min(W,Math.ceil((px+pw*.75)*W));
            const minY=Math.max(0,Math.floor((p.y-ph*1.25)*H)),maxY=Math.min(H,Math.ceil(p.y*H));
            for(let j=minY;j<maxY;j++){
              const v=(p.y-(j+.5)/H)/ph;if(v<0||v>1.25)continue;
              const sway=(noise(v*2.8,pt*.75)-.5)*turbulence*v*.8;
              for(let i=minX;i<maxX;i++){
                const u=((i+.5)/W-px)/pw*2;
                const envelope=1-Math.abs(u+sway)/Math.max(.14,1-v*.75);if(envelope<=0)continue;
                const x=u*4.2+(noise(u*2,v*3-pt)-.5)*turbulence*1.7,y=v*4.4-pt*2.3;
                const n=noise(x,y)*.55+noise(x*2.1,y*2.1)*.30+noise(x*4.3,y*4.3)*.15;
                const field=(1-v)*.93+(n-.48)*(.5+turbulence*.95)+Math.min(1,envelope)*.24-.18;
                const a=clamp(field*4.6)*clamp(envelope*5)*clamp((1.18-v)*5)*opacity*gain*strength*rootAlpha(u,v,pt);
                if(a<=.005)continue;
                const heat=clamp(field*1.55)*4,k=Math.min(3,Math.floor(heat)),f=heat-k,idx=(j*W+i)*4;
                const oldA=data[idx+3]/255,outA=a+oldA*(1-a);
                for(let c=0;c<3;c++){const col=palette[k][c]+(palette[k+1][c]-palette[k][c])*f;data[idx+c]=(col*a+data[idx+c]*oldA*(1-a))/outA;}
                data[idx+3]=Math.round(outA*255);
              }
            }
          }present(image);return;
        }
        for(let j=0;j<H;j++){
          const v=(base-(j+.5)/H)/grownHeight;if(v<0||v>1.25)continue;
          const sway=(noise(v*2.8,t*.75)-.5)*turbulence*v*.8;
          for(let i=0;i<W;i++){
            const u=((i+.5)/W-cx)/width*2;
            // For a field reaching a viewport edge, extend the flame envelope beyond it.
            // Keep the authored width and noise coordinates unchanged.
            const left=cx-width/2,right=cx+width/2,shifted=u+sway;
            const envelopeU=(mode==='pillar'||mode==='jet')?shifted:Math.max(left<=0?-.65:-Infinity,Math.min(right>=1?.65:Infinity,shifted));
            const envelope=(mode==='pillar'||mode==='jet')?1-Math.abs(envelopeU)/(mode==='jet'?Math.max(.12,Math.sin(Math.PI*clamp(v/1.25))):Math.max(.14,1-v*.75)):1-Math.max(0,Math.abs(envelopeU)-.65)/.35;
            if(envelope<=0)continue;
            const x=u*4.2+(noise(u*2,v*3-t)-.5)*turbulence*1.7,y=v*4.4-t*2.3;
            const n=noise(x,y)*.55+noise(x*2.1,y*2.1)*.30+noise(x*4.3,y*4.3)*.15;
            const field=(1-v)*.93+(n-.48)*(.5+turbulence*.95)+Math.min(1,envelope)*.24-.18;
            const a=clamp(field*4.6)*clamp(envelope*5)*clamp((1.18-v)*5)*rootAlpha(u,v,t);if(a<=.005)continue;
            const heat=clamp(field*1.55)*4,k=Math.min(3,Math.floor(heat)),f=heat-k,idx=(j*W+i)*4;
            for(let c=0;c<3;c++)data[idx+c]=palette[k][c]+(palette[k+1][c]-palette[k][c])*f;
            data[idx+3]=Math.round(a*opacity*gain*eased*255);
          }
        }present(image);
      };
      const loop=now=>{if(stopped)return;if(!host.isConnected){stop();return;}if(now-last>=1000/24){last=now;draw(now);}raf=requestAnimationFrame(loop);};
      const start=()=>{if(stopped)return;if(!host.isConnected){stop();return;}host.style.visibility='visible';startAt=performance.now();if(animate&&duration)endTimer=setTimeout(stop,duration);if(animate)raf=requestAnimationFrame(loop);else draw(startAt);};
      if(animate&&delay)timer=setTimeout(start,delay);else start();
    }

    _stopSceneParticles() {
      const layers=this._spParticleLayers||[];this._spParticleLayers=[];this._spParticleRun=null;
      for(const stop of layers)stop();
    }
    // A local particle set replaces the previous set. Only an explicit carry
    // source is inherited by subsequent empty Scenes; stop is a hard boundary.
    _resolveSceneParticleSource(index=this.index) {
      const scenes=this.document?.scenes||[];
      for(let i=index;i>=0;i--){
        const scene=scenes[i],p=scene?.presentation;
        if(p?.particleFlow==='stop')return null;
        if(Array.isArray(p?.particles)&&p.particles.length){
          return (i===index||p.particleFlow==='carry')?{index:i,scene,carry:p.particleFlow==='carry'}:null;
        }
      }
      return null;
    }
    _syncSceneParticles(animate=true) {
      const source=this._resolveSceneParticleSource();
      const run=this._spParticleRun;
      // Keep even an expired run as a marker: advancing must not restart a
      // duration-limited effect or its pending image load/start delay.
      if(source?.carry&&run?.carry&&run.document===this.document&&run.index===source.index&&run.animate===animate&&this._audioRenderMode==='advance')return;
      this._stopSceneParticles();
      if(!source)return;
      this._spParticleRun={document:this.document,index:source.index,carry:source.carry,animate};
      this._renderSceneParticles(source.scene,animate);
    }
    _renderSceneParticles(scene, animate=true) {
      const stage=this.els?.stage, items=scene?.presentation?.particles;
      if(!stage||!Array.isArray(items)||!items.length)return;
      const valid=items.filter(p=>p&&['snow','sakura','rain','sparkle','custom'].includes(p.kind)).slice(0,8);
      if(!valid.length)return;
      const num=(v,d,lo,hi)=>typeof v==='number'&&Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):d;
      const stops=this._spParticleLayers=[];
function drawStar(ctx,x,y,r,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();for(let i=0;i<4;i++){ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.rotate(Math.PI/4);}ctx.stroke();ctx.restore();}
// Phase 8-C-4E: bounded procedural lightning, independent of moving sprites.
function lightningGeometry(s,w,h){
  const out=[],random=Math.random,dim=Math.min(w,h);
  const path=(a,b,n,jitter)=>{const points=[a],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;for(let i=1;i<n;i++){const t=i/n,off=(random()*2-1)*jitter*Math.sin(Math.PI*t);points.push([a[0]+dx*t-dy/len*off,a[1]+dy*t+dx/len*off]);}points.push(b);return points;};
  for(let i=0;i<s.bolts;i++){
    const a=[s.originX*w,s.originY*h],b=[s.targetX*w,s.targetY*h];
    if(s.lightningMode==='radial'){const angle=(i+random()*.65)/s.bolts*Math.PI*2; b[0]=a[0]+Math.cos(angle)*dim*s.radius;b[1]=a[1]+Math.sin(angle)*dim*s.radius;}
    else if(i>0){const spread=dim*.12;a[0]+=(random()-.5)*spread;a[1]+=(random()-.5)*spread;b[0]+=(random()-.5)*spread;b[1]+=(random()-.5)*spread;}
    const length=Math.hypot(b[0]-a[0],b[1]-a[1]);const jitter=Math.min(length*.35,dim*.12)*s.roughness;
    const main=path(a,b,s.segments,jitter);out.push({points:main,weight:1});
    for(let j=0;j<s.branches;j++){const k=1+Math.floor(random()*(main.length-2)),p=main[k],angle=Math.atan2(b[1]-a[1],b[0]-a[0])+(random()<.5?-1:1)*(.35+random()*1.1),l=length*(.12+random()*.23);out.push({points:path(p,[p[0]+Math.cos(angle)*l,p[1]+Math.sin(angle)*l],Math.max(3,Math.floor(s.segments/2)),jitter*.5),weight:.45});}
  }return out;
}
function paintLightning(ctx,paths,s,alpha){
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  for(const path of paths){ctx.beginPath();ctx.moveTo(...path.points[0]);for(const p of path.points.slice(1))ctx.lineTo(...p);
    if(s.style==='ink'||s.style==='neon'||s.style==='soft'){ctx.strokeStyle=s.color;ctx.lineJoin=s.style==='ink'?'miter':'round';ctx.lineCap=s.style==='ink'?'butt':'round';if(s.style!=='ink'&&s.glow>0){ctx.globalAlpha=s.opacity*alpha*.2*s.glow;ctx.lineWidth=s.width*path.weight*(s.style==='soft'?7:5);ctx.stroke();}ctx.globalAlpha=s.opacity*alpha*(s.style==='soft'?.5:1);ctx.lineWidth=Math.max(.35,s.width*path.weight*(s.style==='soft'?2:1));ctx.stroke();continue;}
    if(s.glow>0){ctx.strokeStyle=s.color;ctx.globalAlpha=s.opacity*alpha*.22*s.glow;ctx.lineWidth=s.width*path.weight*(2+4*s.glow);ctx.stroke();ctx.globalAlpha=s.opacity*alpha*.55*s.glow;ctx.lineWidth=s.width*path.weight*2;ctx.stroke();}
    ctx.strokeStyle=s.color;ctx.globalAlpha=s.opacity*alpha;ctx.lineWidth=Math.max(.35,s.width*path.weight);ctx.stroke();ctx.strokeStyle='#ffffff';ctx.globalAlpha=s.opacity*alpha*.78;ctx.lineWidth=Math.max(.25,s.width*path.weight*.42);ctx.stroke();
  }ctx.restore();
}
function makeParticle(spec,w,h){
  const resetY=()=>Math.random()*h, resetX=()=>Math.random()*w;
  const p={x:resetX(),y:resetY(),seed:Math.random()*Math.PI*2,spin:(Math.random()-.5)*0.06};
  if(spec.kind==='rain'){p.length=(8+Math.random()*16)*spec.size;p.vy=(420+Math.random()*380)*spec.speed;p.vx=spec.drift*220*spec.speed+(Math.random()-.5)*30;}
  else if(spec.kind==='sakura'||spec.kind==='custom'){p.size=(6+Math.random()*10)*spec.size*(spec.kind==='custom'?2:1);p.vy=(22+Math.random()*34)*spec.speed;p.vx=(spec.drift*90)+(Math.random()-.5)*38;p.rot=Math.random()*Math.PI*2;}
  else if(spec.kind==='sparkle'){p.size=(1.5+Math.random()*4.5)*spec.size;p.vy=(4+Math.random()*8)*spec.speed;p.vx=(Math.random()-.5)*8+spec.drift*10;p.phase=Math.random()*Math.PI*2;}
  else {p.size=(1.5+Math.random()*5.5)*spec.size;p.vy=(18+Math.random()*48)*spec.speed;p.vx=(Math.random()-.5)*12+spec.drift*28;p.phase=Math.random()*Math.PI*2;}
  if(spec.speed<.2)p.vx*=spec.speed/.2;
  return p;
}

// Phase 8-C-4A: movement is independent of the particle artwork.
// Phase 8-C-4B: perspective projection using a bounded virtual depth.
function isDepthMotion(m){return m==='depthForward'||m==='depthBack'||m==='warp';}
function projectDepth(p,s,w,h){
  const scale=1/p.depthZ;
  p.x=s.originX*w+p.depthX*scale;
  p.y=s.originY*h+p.depthY*scale;
  p.depthScale=Math.max(.15,Math.min(4,scale));
  p.depthAlpha=Math.max(0,Math.min(1,(p.depthZ-.25)*5,(5-p.depthZ)*2));
}
function spawnDepth(p,s,w,h,initial){
  p.spawnSerial=(p.spawnSerial||0)+1;
  const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*Math.max(w,h)*.85*s.depthSpread;
  p.depthX=Math.cos(a)*r;p.depthY=Math.sin(a)*r;
  p.depthZ=initial?.25+Math.random()*4.75:s.motion==='depthBack'?.25:5;
  p.depthSpeed=(.55+Math.random()*.9)*s.speed*(s.motion==='warp'?2.8:1);
  projectDepth(p,s,w,h);p.depthPrevX=p.x;p.depthPrevY=p.y;
  return p;
}
function spawnMotion(p,s,w,h,initial=false){
  if(isDepthMotion(s.motion))return spawnDepth(p,s,w,h,initial);
  p.spawnSerial=(p.spawnSerial||0)+1;
  const rand=Math.random, m=s.motion, e=s.emitter;
  const cx=s.originX*w,cy=s.originY*h, margin=24;
  const angle=s.direction*Math.PI/180;
  let a=angle+(rand()-.5)*s.spread*Math.PI/180;
  let x=rand()*w,y=rand()*h;
  const source=(['inward','spiralIn'].includes(m)&&e==='point')?'all':e==='auto'?({up:'bottom',down:'top',side:'edge',burst:'point',orbit:'point',inward:'all',float:'all',spiralIn:'all',spiralOut:'point',zigzag:'edge'}[m]||'all'):e;
  if(source==='top')y=-margin;
  else if(source==='bottom')y=h+margin;
  else if(source==='left')x=-margin;
  else if(source==='right')x=w+margin;
  else if(source==='edge'){if(Math.abs(Math.cos(angle))>=Math.abs(Math.sin(angle)))x=Math.cos(angle)>=0?-margin:w+margin;else y=Math.sin(angle)>=0?-margin:h+margin;}
  else if(source==='point'){x=cx;y=cy;}
  const speed=(s.kind==='rain'?500:s.kind==='sparkle'?30:70)*s.speed*(.65+rand()*.7);
  if(m==='up')a=-Math.PI/2+(rand()-.5)*s.spread*Math.PI/180;
  if(m==='down')a=Math.PI/2+(rand()-.5)*s.spread*Math.PI/180;
  if(m==='burst')a=rand()*Math.PI*2;
  if(m==='float')a=rand()*Math.PI*2;
  const radius=Math.max(8,Math.min(w,h)*(.06+rand()*.45));
  const orbitAngle=rand()*Math.PI*2;
  if(m==='orbit'&&(e==='auto'||e==='point')){x=cx+Math.cos(orbitAngle)*radius;y=cy+Math.sin(orbitAngle)*radius;}
  Object.assign(p,{x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,motionAge:0,motionLife:3+rand()*7,motionSpeed:speed});
  if(['orbit','spiralIn','spiralOut'].includes(m)){
    p.orbitRadius=Math.max(8,Math.hypot(x-cx,y-cy));p.orbitAngle=Math.atan2(y-cy,x-cx);
    if(m==='spiralOut'&&source==='point'){p.orbitAngle=orbitAngle;p.orbitRadius=initial?8+rand()*radius:8;}
    if(m!=='orbit'){p.x=cx+Math.cos(p.orbitAngle)*p.orbitRadius;p.y=cy+Math.sin(p.orbitAngle)*p.orbitRadius;}
  }
  if(m==='zigzag'){p.zigAngle=a;p.zigPhase=rand()*2;p.zigX=x;p.zigY=y;}
  if(initial && ['up','down','side'].includes(m) && (e==='auto'||e==='all')){p.x=rand()*w;p.y=rand()*h;}
  return p;
}
function stepMotion(p,s,w,h,dt,now){
  const t=dt/1000,cx=s.originX*w,cy=s.originY*h,m=s.motion;
  const windFactor=Math.min(1,s.speed/.2);
  if(isDepthMotion(m)){
    p.depthPrevX=p.x;p.depthPrevY=p.y;
    p.depthZ+=(m==='depthBack'?1:-1)*p.depthSpeed*t;
    if(p.depthZ<=.25||p.depthZ>=5){spawnDepth(p,s,w,h,false);return;}
    projectDepth(p,s,w,h);return;
  }
  p.motionAge+=t;
  if(m==='orbit'){
    const ox=p.x,oy=p.y;p.orbitAngle+=s.speed*t*(s.drift<0?-1:1)*.8;
    p.x=cx+Math.cos(p.orbitAngle)*p.orbitRadius;p.y=cy+Math.sin(p.orbitAngle)*p.orbitRadius;
    p.vx=(p.x-ox)/t;p.vy=(p.y-oy)/t;
  }else if(m==='spiralIn'||m==='spiralOut'){
    const ox=p.x,oy=p.y, sign=m==='spiralIn'?-1:1;
    p.orbitRadius+=sign*p.motionSpeed*t*.65;
    if(p.orbitRadius<5||p.orbitRadius>Math.hypot(Math.max(cx,w-cx),Math.max(cy,h-cy))+80){spawnMotion(p,s,w,h);return;}
    p.orbitAngle=(p.orbitAngle+s.speed*t*(s.drift<0?-1:1)*1.3)%(Math.PI*2);
    p.x=cx+Math.cos(p.orbitAngle)*p.orbitRadius;p.y=cy+Math.sin(p.orbitAngle)*p.orbitRadius;
    p.vx=(p.x-ox)/t;p.vy=(p.y-oy)/t;
  }else if(m==='zigzag'){
    const ox=p.x,oy=p.y,a=p.zigAngle,dist=p.motionSpeed*t;
    const amplitude=Math.max(2,Math.min(80,Math.min(w,h)*.055))*s.zigzagStrength;
    p.zigPhase=(p.zigPhase+dist/Math.max(12,Math.min(w,h)*.10))%2;
    const offset=(1-2*Math.abs(p.zigPhase-1))*amplitude;
    p.zigX+=(Math.cos(a)*dist+s.drift*18*windFactor*t);p.zigY+=Math.sin(a)*dist;
    p.x=p.zigX-Math.sin(a)*offset;p.y=p.zigY+Math.cos(a)*offset;
    p.vx=(p.x-ox)/t;p.vy=(p.y-oy)/t;
  }else if(m==='inward'){
    const dx=cx-p.x,dy=cy-p.y,d=Math.hypot(dx,dy);
    if(d<=Math.max(5,p.motionSpeed*t)){spawnMotion(p,s,w,h);return;}
    p.vx=dx/d*p.motionSpeed;p.vy=dy/d*p.motionSpeed;p.x+=p.vx*t;p.y+=p.vy*t;
  }else if(m==='float'){
    p.vx=Math.cos(now/1700+p.seed)*p.motionSpeed*.35;p.vy=Math.sin(now/2100+p.seed)*p.motionSpeed*.35;
    p.x+=(p.vx+s.drift*18*windFactor)*t;p.y+=p.vy*t;
  }else{p.x+=(p.vx+s.drift*18*windFactor)*t;p.y+=p.vy*t;}
  if(m!=='orbit'&&(p.x<-80||p.x>w+80||p.y<-80||p.y>h+80||(!s.enhanced&&s.speed>=.2&&p.motionAge>p.motionLife)))spawnMotion(p,s,w,h);
}
function paintDepth(ctx,p,s,sprite,now,dt){
  if(p.depthAlpha<=0)return;
  const scale=p.depthScale, alpha=s.opacity*p.depthAlpha;
  if(s.motion==='warp'&&s.depthTrail>0){
    const dx=p.x-p.depthPrevX,dy=p.y-p.depthPrevY;
    const len=Math.hypot(dx,dy),factor=len?Math.min(s.depthTrail*8,Math.max(warpTrailLimit(p,s),1)/len):0;
    if(factor){ctx.save();ctx.globalAlpha=alpha*.7;ctx.strokeStyle=s.kind==='sparkle'?'#fff5b4':s.kind==='sakura'?'#ffb6c1':'#e0edff';ctx.lineWidth=Math.min(8,Math.max(.6,scale*s.size));ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-dx*factor,p.y-dy*factor);ctx.stroke();ctx.restore();}
  }
  // Use the same artwork renderer, with a transient perspective scale.
  const size=p.size,length=p.length,opacity=s.opacity,vx=p.vx,vy=p.vy;
  p.size=(size||1)*scale;p.length=(length||12)*scale;s.opacity=alpha;
  p.vx=p.x-p.depthPrevX;p.vy=p.y-p.depthPrevY;
  try{paintMotion(ctx,p,s,sprite,now,dt);}finally{p.size=size;p.length=length;s.opacity=opacity;p.vx=vx;p.vy=vy;}
}
function warpTrailLimit(p,s){return 100*s.depthTrail;}
function paintStyledParticle(ctx,p,s,now,legacy=false){
  const style=s.style,kind=s.kind;if(style==='classic'||kind==='custom')return false;
  ctx.save();const tw=(Math.sin(now/280+(p.phase||0))+1)/2;
  const col=kind==='rain'?'#dcebff':kind==='sakura'?'#ffb6c1':kind==='sparkle'?'#fff5b4':'#ffffff';
  ctx.globalAlpha=s.opacity*(kind==='sparkle'?.18+tw*.82:kind==='rain'?.73:.85);ctx.strokeStyle=ctx.fillStyle=col;
  if(style==='neon'){ctx.shadowColor=col;ctx.shadowBlur=5;}
  if(kind==='rain'){const n=Math.hypot(p.vx,p.vy)||1,dx=legacy?p.vx*.035:p.vx/n*p.length,dy=legacy?p.length:p.vy/n*p.length;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-dx,p.y-dy);ctx.lineWidth=Math.max(.8,s.size*(style==='soft'?3:style==='ink'?1.4:1.1));ctx.lineCap=style==='ink'?'butt':'round';if(style==='soft')ctx.globalAlpha*=.4;ctx.stroke();}
  else if(kind==='sparkle'&&style!=='soft'){ctx.lineWidth=style==='ink'?1.5:1;drawStar(ctx,p.x,p.y,p.size*(.7+tw*.8),now/900+(p.phase||0));}
  else if(kind==='sakura'&&style!=='soft'){ctx.translate(p.x,p.y);ctx.rotate(p.rot||0);ctx.beginPath();ctx.ellipse(-p.size*.18,0,p.size*.38,p.size*.22,Math.PI/4,0,Math.PI*2);ctx.ellipse(p.size*.18,0,p.size*.38,p.size*.22,-Math.PI/4,0,Math.PI*2);ctx.lineWidth=1.1;ctx.stroke();}
  else if(style==='soft'){const r=Math.max(1,p.size*2);const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);gr.addColorStop(0,col);gr.addColorStop(1,'transparent');ctx.fillStyle=gr;ctx.globalAlpha*=.65;ctx.fillRect(p.x-r,p.y-r,2*r,2*r);}
  else if(style==='ink'){const r=Math.max(.7,p.size*.65);ctx.fillRect(p.x-r,p.y-r,r*2,r*2);}
  else{ctx.beginPath();ctx.arc(p.x,p.y,Math.max(.5,p.size),0,Math.PI*2);ctx.lineWidth=1;ctx.stroke();}ctx.restore();return true;
}
function paintMotion(ctx,p,s,sprite,now,dt){
  if(s.style!=='classic'&&s.kind!=='custom'){if(s.kind==='sakura')p.rot=(p.rot||0)+p.spin*dt/16;if(paintStyledParticle(ctx,p,s,now))return;}
  if(s.kind==='rain'){
    const norm=Math.hypot(p.vx,p.vy)||1;ctx.strokeStyle=`rgba(220,235,255,${s.opacity*.73})`;ctx.lineWidth=Math.max(.8,1.1*s.size);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx/norm*p.length,p.y-p.vy/norm*p.length);ctx.stroke();return;
  }
  if(s.kind==='sparkle'){const tw=(Math.sin(now/280+p.phase)+1)/2;ctx.strokeStyle=`rgba(255,245,180,${s.opacity*(.18+tw*.82)})`;ctx.lineWidth=1;drawStar(ctx,p.x,p.y,p.size*(.7+tw*.8),now/900+p.phase);return;}
  if(s.kind==='snow'){ctx.fillStyle=`rgba(255,255,255,${Math.min(1,s.opacity*(.8+.25*Math.sin(now/800+p.phase)))})`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();return;}
  p.rot=(p.rot||0)+p.spin*dt/16;
  ctx.save();ctx.translate(p.x,p.y);if(s.kind==='sakura'||s.rotation)ctx.rotate(p.rot);ctx.globalAlpha=s.opacity;
  if(s.kind==='custom'){if(sprite?.complete&&sprite.naturalWidth){const scale=p.size/Math.max(sprite.naturalWidth,sprite.naturalHeight),w=sprite.naturalWidth*scale,h=sprite.naturalHeight*scale;ctx.drawImage(sprite,-w/2,-h/2,w,h);}}
  else {ctx.fillStyle='rgba(255,182,193,0.92)';ctx.beginPath();ctx.ellipse(-p.size*.18,0,p.size*.38,p.size*.22,Math.PI/4,0,Math.PI*2);ctx.ellipse(p.size*.18,0,p.size*.38,p.size*.22,-Math.PI/4,0,Math.PI*2);ctx.fill();}ctx.restore();
}

// Phase 8-C-4C: opt-in lifecycle, time scaling, bounded artwork afterimages.
function initParticleLife(p,s,initial){
  p.fxAge=initial&&s.emission==='continuous'?Math.random()*s.life:0;
  p.fxDead=false;p.fxTrail=[];p.fxSample=0;
  return p;
}
function newParticleLife(s,w,h,initial=false){
  const p=makeParticle(s,w,h);
  if(s.motion!=='legacy')spawnMotion(p,s,w,h,initial&&s.emission==='continuous');
  else if(!initial||s.emission!=='continuous'){
    p.x=Math.random()*w;p.y=s.emission==='continuous'?-20:Math.random()*h;
  }
  return initParticleLife(p,s,initial);
}
function advanceParticleLife(p,s,w,h,dt,now){
  if(p.fxDead)return;
  const progress=Math.min(1,p.fxAge/s.life);
  const rate=Math.max(.05,1+s.acceleration*progress);
  const serial=p.spawnSerial;
  p.fxAge+=dt/1000;
  let expired=p.fxAge>=s.life;
  if(!expired){
    if(s.motion==='legacy'){
      p.x+=p.vx*dt*rate/1000;p.y+=p.vy*dt*rate/1000;
      expired=p.y-(p.size||p.length||1)>h+24||p.x<-80||p.x>w+80;
    }else{
      stepMotion(p,s,w,h,dt*rate,now);
      expired=p.spawnSerial!==serial;
    }
  }
  if(expired){
    if(s.emission!=='continuous'){p.fxDead=true;p.fxTrail.length=0;return;}
    if(p.spawnSerial!==serial)initParticleLife(p,s,false);
    else Object.assign(p,newParticleLife(s,w,h,false));
  }
}
function paintParticleLife(ctx,p,s,sprite,now,dt){
  if(p.fxDead)return;
  const progress=Math.min(1,p.fxAge/s.life);
  const scale=s.startScale+(s.endScale-s.startScale)*progress;
  const depth=isDepthMotion(s.motion);
  // Store projected snapshots at a bounded rate, with at most four ghosts.
  if(s.trail>0&&now>=p.fxSample){
    p.fxSample=now+Math.max(16,s.trail*1000/4);
    p.fxTrail.push({x:p.x,y:p.y,size:(p.size||1)*scale*(depth?p.depthScale:1),length:(p.length||1)*scale*(depth?p.depthScale:1),vx:depth?p.x-p.depthPrevX:p.vx,vy:depth?p.y-p.depthPrevY:p.vy,rot:p.rot,phase:p.phase,spin:p.spin,alpha:depth?p.depthAlpha:1,time:now});
    if(p.fxTrail.length>5)p.fxTrail.shift();
  }
  if(s.trail>0){
    for(const ghost of p.fxTrail){
      const age=(now-ghost.time)/1000;
      if(age<=0||age>s.trail)continue;
      const opacity=s.opacity;s.opacity=opacity*s.trailOpacity*ghost.alpha*(1-age/s.trail);
      try{paintMotion(ctx,ghost,s,sprite,now,0);}finally{s.opacity=opacity;}
    }
  }
  if(scale<=0)return;
  const size=p.size,length=p.length;
  p.size=(size||1)*scale;p.length=(length||1)*scale;
  try{if(depth)paintDepth(ctx,p,s,sprite,now,dt);else paintMotion(ctx,p,s,sprite,now,dt);}
  finally{p.size=size;p.length=length;}
}

      for(const item of valid){
        const kind=item.kind;
        const spec={kind,count:Math.round(num(item.count,kind==='rain'?70:kind==='sparkle'?26:kind==='sakura'?28:38,1,260)),size:num(item.size,100,20,300)/100,speed:num(item.speed,100,1,2000)/100,opacity:num(item.opacity,55,0,100)/100,drift:num(item.drift,kind==='rain'?-35:kind==='sakura'?28:kind==='snow'?10:0,-100,100)/100,delay:num(item.delay,0,0,30000),duration:num(item.duration,0,0,120000),rotation:item.rotation!==false};
        spec.style=['ink','neon','soft'].includes(item.style)?item.style:'classic';
        spec.motion=['down','up','side','burst','inward','orbit','float','spiralIn','spiralOut','zigzag','depthForward','depthBack','warp'].includes(item.motion)?item.motion:'legacy';
        spec.emitter=['auto','all','top','bottom','left','right','point'].includes(item.emitter)?item.emitter:'auto';
        spec.originX=num(item.originX,50,0,100)/100;spec.originY=num(item.originY,50,0,100)/100;
        spec.direction=num(item.direction,0,0,360);spec.spread=num(item.spread,30,0,180);spec.zigzagStrength=num(item.zigzagStrength,100,0,200)/100;spec.depthSpread=num(item.depthSpread,100,20,200)/100;spec.depthTrail=num(item.depthTrail,100,0,200)/100;
        spec.acceleration=num(item.acceleration,0,-95,400)/100;
        spec.startScale=num(item.startScale,100,0,300)/100;spec.endScale=num(item.endScale,100,0,300)/100;
        spec.trail=num(item.trail,0,0,1);spec.trailOpacity=num(item.trailOpacity,50,0,100)/100;
        spec.emission=['once','interval'].includes(item.emission)?item.emission:'continuous';
        spec.life=num(item.life,3,.1,30);spec.interval=num(item.interval,3,.1,60);
        spec.lightning=item.motion==='lightning';
        if(spec.lightning){
          spec.lightningMode=item.lightningMode==='radial'?'radial':'bolt';
          spec.originX=num(item.originX,50,0,100)/100;spec.originY=num(item.originY,0,0,100)/100;
          spec.targetX=num(item.lightningTargetX,50,0,100)/100;spec.targetY=num(item.lightningTargetY,100,0,100)/100;
          spec.radius=num(item.lightningRadius,70,5,150)/100;
          spec.bolts=Math.round(num(item.lightningBolts,1,1,8));spec.branches=Math.round(num(item.lightningBranches,3,0,6));spec.segments=Math.round(num(item.lightningSegments,12,4,24));
          spec.roughness=num(item.lightningRoughness,100,0,200)/100;spec.width=num(item.lightningWidth,2,0.5,12);spec.glow=num(item.lightningGlow,70,0,100)/100;
          spec.color=typeof item.lightningColor==='string'&&/^#[0-9a-f]{6}$/i.test(item.lightningColor)?item.lightningColor:'#83baff';
          spec.flash=num(item.lightningFlash,.22,.08,1);spec.period=Math.max(spec.flash+.12,num(item.lightningPeriod,1.6,.4,30));
          spec.lightningOnce=item.lightningRepeat==='once';
          spec.reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
        }
        spec.enhanced=spec.acceleration!==0||spec.startScale!==1||spec.endScale!==1||spec.trail>0||spec.emission!=='continuous'||item.life!=null;
        if(!spec.opacity||(!spec.lightning&&kind==='custom'&&!item.image?.src))continue;
        let sprite=null;if(!spec.lightning&&kind==='custom'){sprite=new Image();sprite.decoding='async';}
        const host=document.createElement('div'),canvas=document.createElement('canvas');host.className='sp-scene-particles';host.setAttribute('aria-hidden','true');
        Object.assign(host.style,{position:'absolute',inset:'0',overflow:'hidden',pointerEvents:'none',zIndex:item.front?'81':'auto'});
        Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});canvas.width=canvas.height=1;host.append(canvas);
        if(item.front)stage.append(host);else stage.insertBefore(host,this.els.scenes?.parentNode===stage?this.els.scenes:stage.firstChild);
        const ctx=canvas.getContext('2d');if(!ctx){host.remove();continue;}
        const state={raf:0,timer:0,endTimer:0,last:0,particles:[],w:0,h:0,resizeDirty:true,observer:null,stopped:false,cycle:0,boltPaths:null,boltCycle:-1,boltStart:null,boltDone:false};
        const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;if(w===state.w&&h===state.h)return;const oldW=state.w,oldH=state.h;state.w=w;state.h=h;const dpr=Math.min(2,globalThis.devicePixelRatio||1,Math.sqrt(1000000/(w*h)));canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);if(spec.lightning){state.boltPaths=null;return;}if(spec.enhanced&&state.particles.length){
          const sx=w/oldW,sy=h/oldH;
          for(const p of state.particles){p.x*=sx;p.y*=sy;if(isDepthMotion(spec.motion)){p.depthX*=sx;p.depthY*=sy;projectDepth(p,spec,w,h);p.depthPrevX=p.x;p.depthPrevY=p.y;}if(p.zigX!=null){p.zigX*=sx;p.zigY*=sy;}if(p.orbitRadius!=null)p.orbitRadius*=Math.min(sx,sy);p.fxTrail.length=0;}
        }else state.particles=Array.from({length:spec.count},()=>{if(spec.enhanced)return newParticleLife(spec,w,h,true);const p=makeParticle(spec,w,h);return spec.motion==='legacy'?p:spawnMotion(p,spec,w,h,true);});};
        const reset=p=>{Object.assign(p,makeParticle(spec,state.w,state.h));p.y=-20-Math.random()*Math.max(40,state.h*.2);};
  const draw=(now)=>{if(!state.observer||state.resizeDirty){resize();state.resizeDirty=false;}if(!state.w||!state.h)return;const last=state.last||now,dt=Math.min(40,Math.max(8,now-last));state.last=now;ctx.clearRect(0,0,state.w,state.h);ctx.globalCompositeOperation='source-over';
    if(spec.lightning){
      if(state.boltStart===null)state.boltStart=now;
      const elapsed=animate&&!spec.reduced?Math.max(0,(now-state.boltStart)/1000):0;
      if(spec.lightningOnce&&elapsed>=spec.flash){state.boltDone=true;return;}
      const cycle=Math.floor(elapsed/spec.period),phase=elapsed-cycle*spec.period;
      if(phase>=spec.flash)return;
      if(!state.boltPaths||state.boltCycle!==cycle){state.boltPaths=lightningGeometry(spec,state.w,state.h);state.boltCycle=cycle;}
      paintLightning(ctx,state.boltPaths,spec,spec.reduced?.6:Math.pow(1-phase/spec.flash,.65));return;
    }
    if(spec.enhanced){
      if(spec.emission==='interval'&&animate){state.cycle+=dt/1000;if(state.cycle>=spec.interval){state.cycle%=spec.interval;state.particles=Array.from({length:spec.count},()=>newParticleLife(spec,state.w,state.h,false));}}
      for(const p of state.particles){if(animate)advanceParticleLife(p,spec,state.w,state.h,dt,now);paintParticleLife(ctx,p,spec,sprite,now,dt);}
      return;
    }
    for(const p of state.particles){if(spec.motion!=='legacy'){stepMotion(p,spec,state.w,state.h,dt,now);if(isDepthMotion(spec.motion))paintDepth(ctx,p,spec,sprite,now,dt);else paintMotion(ctx,p,spec,sprite,now,dt);continue;}if(spec.kind==='rain'){p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;if(!paintStyledParticle(ctx,p,spec,now,true)){ctx.strokeStyle=`rgba(220,235,255,${spec.opacity*0.73})`;ctx.lineWidth=Math.max(.8,1.1*spec.size);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*0.035,p.y-p.length);ctx.stroke();}if(p.y-p.length>state.h||p.x<-80||p.x>state.w+80)reset(p,true);}else if(spec.kind==='custom'){p.x+=p.vx*dt/1000+Math.sin(now/1000+p.seed)*.18*Math.min(1,spec.speed/.2);p.y+=p.vy*dt/1000;p.rot=(p.rot||0)+p.spin*dt/16;if(sprite?.complete&&sprite.naturalWidth){const scale=p.size/Math.max(sprite.naturalWidth,sprite.naturalHeight),w=sprite.naturalWidth*scale,h=sprite.naturalHeight*scale;ctx.save();ctx.translate(p.x,p.y);if(spec.rotation)ctx.rotate(p.rot);ctx.globalAlpha=spec.opacity;ctx.drawImage(sprite,-w/2,-h/2,w,h);ctx.restore();}if(p.y-p.size>state.h+18||p.x<-80||p.x>state.w+80)reset(p,true);}else if(spec.kind==='sakura'){p.x+=p.vx*dt/1000+Math.sin((now/1000)+p.seed)*.18*Math.min(1,spec.speed/.2);p.y+=p.vy*dt/1000;p.rot=(p.rot||0)+p.spin*dt/16;if(!paintStyledParticle(ctx,p,spec,now,true)){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot||0);ctx.globalAlpha=Math.min(1,spec.opacity*(0.45+Math.sin(now/700+p.seed)*0.08+0.62));ctx.fillStyle='rgba(255,182,193,0.92)';ctx.beginPath();ctx.ellipse(-p.size*.18,0,p.size*.38,p.size*.22,Math.PI/4,0,Math.PI*2);ctx.ellipse(p.size*.18,0,p.size*.38,p.size*.22,-Math.PI/4,0,Math.PI*2);ctx.fill();ctx.restore();}if(p.y-p.size>state.h+18||p.x<-40||p.x>state.w+40)reset(p,true);}else if(spec.kind==='sparkle'){p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;if(!paintStyledParticle(ctx,p,spec,now,true)){const tw=(Math.sin(now/280+p.phase)+1)/2;ctx.strokeStyle=`rgba(255,245,180,${spec.opacity*(0.18+tw*0.82)})`;ctx.lineWidth=1;drawStar(ctx,p.x,p.y,p.size*(0.7+tw*.8),now/900+p.phase);}if(p.y-p.size>state.h+12||p.x<-20||p.x>state.w+20)reset(p,true);}else{p.x+=p.vx*dt/1000+Math.sin(now/900+p.phase)*0.12*Math.min(1,spec.speed/.2);p.y+=p.vy*dt/1000;if(!paintStyledParticle(ctx,p,spec,now,true)){ctx.fillStyle=`rgba(255,255,255,${spec.opacity*(0.35+0.25*Math.sin(now/800+p.phase)+0.45)})`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();}if(p.y-p.size>state.h+10||p.x<-20||p.x>state.w+20)reset(p,true);}}
  };
        const stop=()=>{if(state.stopped)return;state.stopped=true;clearTimeout(state.timer);clearTimeout(state.endTimer);if(sprite){sprite.onload=sprite.onerror=null;sprite.removeAttribute('src');sprite=null;}cancelAnimationFrame(state.raf);state.observer?.disconnect();state.observer=null;state.particles.length=0;state.boltPaths=null;canvas.width=canvas.height=1;host.remove();};
        stops.push(stop);
        const loop=now=>{if(state.stopped)return;if(!host.isConnected){stop();return;}draw(now);if(state.boltDone||(!spec.lightning&&spec.emission==='once'&&state.particles.length&&state.particles.every(p=>p.fxDead))){stop();return;}state.raf=requestAnimationFrame(loop);};
        const start=()=>{if(state.stopped)return;if(!host.isConnected){stop();return;}if(animate&&typeof ResizeObserver==='function'){state.observer=new ResizeObserver(()=>{state.resizeDirty=true;});state.observer.observe(host);}resize();if(animate){if(spec.duration)state.endTimer=setTimeout(stop,spec.duration);state.raf=requestAnimationFrame(loop);}else draw(performance.now());};
        const ready=()=>{if(state.stopped)return;if(animate&&spec.delay)state.timer=setTimeout(start,spec.delay);else start();};
        if(sprite){sprite.onload=()=>{if(sprite?.naturalWidth)ready();else stop();};sprite.onerror=stop;sprite.src=item.image.src;}else ready();
      }
    }

    _renderAdditionalImages(scene, animate=true, sound=true) {
      const items=scene?.presentation?.additionalImages;
      if(!Array.isArray(items)||!items.length||!this.els?.stage)return;
      const layer=document.createElement('div');layer.className='sp-additional-images';
      layer.setAttribute('aria-hidden','true');
      const timers=layer._effectTimers=new Set();const later=(fn,ms)=>{const timer=setTimeout(()=>{timers.delete(timer);fn();},ms);timers.add(timer);};
      Object.assign(layer.style,{position:'absolute',inset:'0',overflow:'hidden',pointerEvents:'none',zIndex:'80'});
      const num=(v,d,min,max)=>typeof v==='number'&&Number.isFinite(v)?Math.max(min,Math.min(max,v)):d;
      const names={fade:'spOriginalFade',pop:'spOriginalPop',blur:'spOriginalBlur',shake:'spOriginalShake',impact:'spFxImpactAhako',slam:'spFxSlamV2',flash:'spFxFlashAhako',rush:'spFxRushV2',burst:'spFxBurstV2',whisper:'spOriginalWhisperEnter'};
      const vector={top:[0,-1],bottom:[0,1],left:[-1,0],right:[1,0],'top-left':[-1,-1],'top-right':[1,-1],'bottom-left':[-1,1],'bottom-right':[1,1]};
      for(const item of items.slice(0,30)){
        if(typeof item?.src!=='string'||!item.src)continue;
        const anchor=document.createElement('div'),shell=document.createElement('div'),img=document.createElement('img');anchor.dataset.additionalImageId=String(item.id||'');img.alt='';img.draggable=false;img.decoding='async';
        Object.assign(anchor.style,{position:'absolute',left:num(item.x,50,0,100)+'%',top:num(item.y,50,0,100)+'%',width:num(item.width,30,1,200)+'%',opacity:String(num(item.opacity,100,0,100)/100),transform:`translate(-50%,-50%) rotate(${num(item.angle,0,-180,180)}deg) scale(${num(item.scaleX,100,25,250)/100*(item.flipX?-1:1)},${num(item.scaleY,100,25,250)/100*(item.flipY?-1:1)})`,pointerEvents:'none'});
        Object.assign(img.style,{display:'block',width:'100%',height:'auto',maxWidth:'none',maxHeight:'none'});
        img.onerror=()=>{img.hidden=true;};img.src=item.src;shell.append(img);anchor.append(shell);layer.append(anchor);
        if(!animate||(!item.effect&&!item.direction&&!item.delay&&!item.disappearAfter&&!item.se?.src))continue;
        const delay=num(item.delay,0,0,30)*1000,duration=num(item.duration,.8,.08,6)*1000,after=num(item.disappearAfter,0,0,120)*1000,fade=num(item.disappearFade,.7,.1,4)*1000;
        if(delay>0||Object.hasOwn(names,item.effect)||Object.hasOwn(vector,item.direction)||after&&after<=delay)shell.style.visibility='hidden';
        const launch=()=>{if(!layer.isConnected)return;shell.style.visibility='visible';
          const name=Object.hasOwn(names,item.effect)?names[item.effect]:null;
          if(name)img.style.animation=`${name} ${duration}ms ease-out both`;
          const v=Object.hasOwn(vector,item.direction)?vector[item.direction]:null;if(v&&shell.animate)shell.animate([{translate:`${v[0]*layer.clientWidth*.28}px ${v[1]*layer.clientHeight*.18}px`},{translate:'0px 0px'}],{duration,easing:'ease-out'});
          if(sound&&item.se?.src)this._playOneShot({channel:'oneshot',action:'play',src:item.se.src,volume:num(item.se.volume,1,0,1)});
        };
        if(!after||after>delay)later(launch,delay);
        if(after>0)later(()=>{
          if(!layer.isConnected||shell.style.visibility==='hidden')return;
          const motion=item.exitDirection;
          if(motion==='shatter'||motion==='explode'){
            // Use the same exit keyframes as the manga and text Player. The
            // anchor retains authored rotation, flip, scale and position.
            const name=motion==='shatter'?'spDisappearShatter':'spDisappearExplode';
            shell.style.animation=`${name} ${fade}ms ${motion==='shatter'?'cubic-bezier(.18,.7,.2,1)':'cubic-bezier(.12,.76,.14,1)'} both`;
            later(()=>{shell.style.visibility='hidden';shell.style.animation='';},fade);
          }else{
            const v=Object.hasOwn(vector,motion)?vector[motion]:[0,0];
            if(shell.animate){const a=shell.animate([{opacity:1},{opacity:0,translate:`${v[0]*layer.clientWidth*.28}px ${v[1]*layer.clientHeight*.18}px`}],{duration:fade,fill:'forwards'});a.onfinish=()=>{shell.style.visibility='hidden';};}else shell.style.visibility='hidden';
          }
        },after);
      }
      if(layer.childElementCount){this.els.stage.append(layer);this._spAdditionalImages=layer;}
    }

    _render() {
      if (!this.document) return;
      this._simultaneousLayoutPending=false;this._simultaneousEpoch=(this._simultaneousEpoch||0)+1;
      this._resetPresentationRuntime(true);
      this._clearLayoutTimers();

      const scenes = this.document.scenes;
      const active = scenes[this._simultaneousBounds(this.index).start];
      this._renderAdditionalImages(scenes[this.index], true && this._audioRenderMode!=='cover', (this._audioRenderMode==='advance'||this._audioRenderMode==='load'));
      this._syncSceneParticles(this._audioRenderMode!=='cover');
      this._syncSceneEnvironment(this._audioRenderMode!=='cover');
      this._syncSceneProjectile(this._audioRenderMode!=='cover');
      const display = this._hasCredits(active?.presentation) ? 'solo' : active?.presentation?.display || 'stack';
      const visible = this._visibleScenes(display);
      const isForwardStack = this._audioRenderMode === 'advance' && (display === 'stack' || display === 'overlay');
      if(isForwardStack){
        const stage=this.els.stage;
        for(const node of this.els.scenes.querySelectorAll('.sp-scene')){
          if(node.classList.contains('is-disappearing')&&
             (node.classList.contains('is-disappear-explode')||node.classList.contains('is-disappear-shatter'))){
            node.classList.add('is-disappeared');
            node.classList.remove('is-disappearing');
          }
          if(display==='overlay'&&node.style.transform){
            const previous=node.style.transform.match(/^translate3d\(\s*(-?[\d.]+)px,\s*(-?[\d.]+)px,/);
            if(previous)node._spOverlayAnchor={x:Number(previous[1]),y:Number(previous[2]),width:stage.clientWidth,height:stage.clientHeight};
          }else delete node._spOverlayAnchor;
        }
      }

      if (visible.some(entry=>this._simultaneousBounds(entry.index).id)) {
        this._renderSimultaneousVisible(visible,active,display,isForwardStack);
      } else if (isForwardStack) {
        this._renderStackWithBreathing(visible, active);
      } else {
        // Restore/load/history jumps should be immediate and deterministic.
        this.els.scenes.innerHTML = '';
        const nodes = [];
        const stillNodes = [];
        visible.forEach(({ scene, index }) => {
          const node = this._sceneNode(scene, index === this.index, this.index - index);
          // Solo/load/history uses this deterministic render path instead of the
          // forward-stack entrance path. A `still` Scene must therefore suppress
          // the Scene-container transition here as well, otherwise the browser
          // interpolates from the base translateY entrance to its measured Y and
          // it visibly drops in even though entryMotion is `still`.
          if (node.dataset.entryMotion === 'still') {
            node.style.transition = 'none';
            stillNodes.push(node);
          }
          node.classList.add('is-visible');
          this.els.scenes.appendChild(node);
          nodes.push(node);
        });
        this._updateSceneAges(nodes, visible);
        if (display === 'overlay') this._positionOverlayNodes(nodes, visible);
        else this._positionSceneNodes(nodes, visible, 0);
        const newest = nodes[nodes.length - 1];
        if (newest) this._activatePresentation(active, newest);
        if (stillNodes.length) {
          // Keep transition suppression through the first painted frame. Restore it
          // afterwards so later stack reflow/history movement behaves normally.
          requestAnimationFrame(() => requestAnimationFrame(() => {
            stillNodes.forEach((node) => { node.style.transition = ''; });
          }));
        }
      }

      this.els.current.textContent = String(this.index + 1);
      this.els.bar.style.width = `${this.progress * 100}%`;
      this.els.prev.disabled = !this.options.allowPrevious || this.maxVisitedIndex <= 0;
      this.host.dataset.display = display;
      this.host.dataset.sceneId = active.id;
      this.host.dataset.sceneType = active.type;
      this.host.dataset.sceneFlow = active.presentation?.flow==='horizontal'?'horizontal':'vertical';
      this.host.dataset.writingMode = active.presentation?.text?.writingMode==='vertical-rl'?'vertical-rl':'horizontal-tb';

      this._applyCorePresentation(active);
      this._applyBackgroundForIndex(this.index);

      if (this._audioRenderMode === 'preview') {
        // Authoring refresh leaves the currently playing transport untouched.
      } else if (this._audioRenderMode === 'cover') {
        // Cover preload: visuals only. Scene BGM / Ambient / SE must remain silent.
        this._stopAllAudio(true);
      } else if (this._audioRenderMode === 'advance') {
        this._applySceneAudio(active, false);
      } else {
        const mode = this._audioRenderMode;
        this._restoreAudioForIndex(this.index);
        if (mode === 'load') this._queueInitialOneShots(active);
      }
      this._audioRenderMode = 'advance';

      if (!isForwardStack) this._scheduleAuto();
    }

    _visibleScenes(display) {
      const grouped=this._simultaneousVisible(display);if(grouped)return grouped;
      const scenes = this.document.scenes;
      if (display === 'solo') return [{ scene: scenes[this.index], index: this.index }];

      if (display === 'overlay') {
        let start = this.index;
        while (start > 0 && (scenes[start - 1].presentation?.display || 'stack') === 'overlay') start -= 1;
        // Keep one preceding Scene as the visual base, then accumulate overlay Scenes on it.
        if (start > 0) start -= 1;
        start = Math.max(start, this.index - this.options.maxStackVisible + 1);
        return scenes.slice(start, this.index + 1).map((scene, offset) => ({ scene, index: start + offset }));
      }

      if (scenes[this.index]?.presentation?.flow === 'horizontal') {
        const start=Math.max(0,this.index-1);
        return scenes.slice(start,this.index+1).map((scene,offset)=>({scene,index:start+offset}));
      }

      // A previous solo scene resets the visual stack, but that solo Scene itself
      // becomes the new base. Later `stack` Scenes must build on top of it.
      let start = 0;
      for (let i = this.index - 1; i >= 0; i -= 1) {
        if (scenes[i].presentation?.flow === 'horizontal') {
          start = i;
          break;
        }
        if ((scenes[i].presentation?.display || 'stack') === 'solo') {
          start = i;
          break;
        }
      }
      start = Math.max(start, this.index - this.options.maxStackVisible + 1);
      return scenes.slice(start, this.index + 1).map((scene, offset) => ({ scene, index: start + offset }));
    }


    _resetBackgroundLayers() {
      if (!this.els?.bgA || !this.els?.bgB) return;
      [this.els.bgA, this.els.bgB].forEach((layer) => {
        layer.className = layer.classList.contains('sp-bg-a') ? 'sp-bg-layer sp-bg-a' : 'sp-bg-layer sp-bg-b';
        this._disposeBackgroundVideo(layer);
        layer.removeAttribute('style');
      });
      this.els.bgA.classList.add('is-current');
      this.els.bgB.classList.remove('is-current');
      if (this.els.veil) this.els.veil.removeAttribute('style');
      if (this.els.bgTextures) {
        this.els.bgTextures.removeAttribute('style');
        this.els.bgTextures.dataset.texture = '';
      }
      this.host.classList.remove('sp-has-background','sp-bg-glitching');
    }

    _backgroundStateAt(index) {
      const doc = this.document;
      const scenes = doc?.scenes || [];
      const target = Math.max(0, Math.min(Number(index) || 0, Math.max(0, scenes.length - 1)));

      // A different document must never inherit cached state from the old one.
      if (this._backgroundStateCacheDocument !== doc) {
        this._backgroundStateCacheDocument = doc;
        this._backgroundStateCache = [];
      }

      const cache = this._backgroundStateCache || (this._backgroundStateCache = []);
      if (cache[target]) return { ...cache[target] };

      const defaults = {
        src: '',
        transition: 'fade',
        dim: null,
        blur: 0,
        fit: 'cover',
        position: 'center center',
        reveal: null,
        motion: null,
        textures: null
      };

      // Continue from the nearest cached prefix instead of rescanning Scene 1.
      let start = 0;
      let state = { ...defaults };
      for (let i = target - 1; i >= 0; i -= 1) {
        if (cache[i]) {
          state = { ...cache[i] };
          start = i + 1;
          break;
        }
      }

      for (let i = start; i <= target; i += 1) {
        const bg = this._simultaneousBounds(i).start===i?scenes[i]?.presentation?.background:null;
        if (bg && typeof bg === 'object') {
          if (Object.prototype.hasOwnProperty.call(bg, "src") && bg.src !== state.src) { state.mediaType = bg.mediaType || "image"; state.video = {}; }
          Object.keys(bg).forEach((key) => {
            const value = bg[key];
            if (value !== undefined) state[key] = (value && typeof value === 'object' && !Array.isArray(value))
              ? { ...(state[key] && typeof state[key] === 'object' ? state[key] : {}), ...value }
              : value;
          });
        }
        cache[i] = { ...state };
      }
      return { ...cache[target] };
    }

    // AHAKO_360_PROTO_V1_2 — screen-fixed text/UI, yaw-driven horizontal panorama.
    _is360Background(state=this.backgroundState){ return state?.projection === '360'; }
    _isFinitePanorama(state=this.backgroundState){ return state?.projection === 'panorama'; }
    _isSpatialBackground(state=this.backgroundState){ return this._is360Background(state)||this._isFinitePanorama(state); }
    _requestMotionPermissionIfNeeded(){
      const hasSpatial=(this.document?.scenes||[]).some(sc=>['360','panorama'].includes(sc?.presentation?.background?.projection));
      if(!hasSpatial || this._motionPermissionAsked) return;
      this._motionPermissionAsked=true;
      const DOE=global.DeviceOrientationEvent;
      if(DOE && typeof DOE.requestPermission==='function'){
        try{ Promise.resolve(DOE.requestPermission()).then(v=>{this._motionAllowed=v==='granted';if(this._motionAllowed)this._bind360Motion();}).catch(()=>{}); }catch(_){ }
      }else{ this._motionAllowed=true; this._bind360Motion(); }
    }
    _bind360Motion(){
      if(this._motionBound)return; this._motionBound=true;
      this._on(global,'deviceorientation',(e)=>{
        if(!this._isSpatialBackground() || !this._motionAllowed || this.backgroundState?.motionSensor===false || this._panoViewLocked)return;
        const {alpha,beta,gamma}=e;
        if(!Number.isFinite(beta))return;
        const previousHeading=this._motionLastHeading;
        const radians=Math.PI/180;
        // Project the screen normal onto the horizontal plane in the device's
        // Z-X'-Y'' rotation order. Alpha alone also changes with device roll.
        const roll=Number.isFinite(gamma)?gamma*radians:0;
        const horizontalX=Math.sin(roll);
        const horizontalY=Math.sin(beta*radians)*Math.cos(roll);
        const horizontalLength=Math.hypot(horizontalX,horizontalY);
        // Hysteresis keeps the heading from toggling near a vertical sightline.
        const minimumLength=Math.sin((previousHeading==null?18:12)*radians);
        const heading=Number.isFinite(alpha)&&horizontalLength>=minimumLength
          ?(alpha+Math.atan2(horizontalX,horizontalY)/radians+360)%360
          :null;
        this._motionLastHeading=heading;
        if(this._motionBaseBeta==null){
          this._motionBaseBeta=beta;
          this._panoSensorYaw=Number(this._panoSensorYaw)||0;
          this._panoSensorPitch=Number(this._panoSensorPitch)||0;
          return;
        }
        let da=0;
        if(heading==null||previousHeading==null){
          // Drop residual velocity and rebase at the first reliable heading.
          // Pitch can continue updating while the horizontal position is held.
          this._panoYawVelocity=0;
        }else{
          da=((heading-previousHeading+540)%360)-180;
        }
        // Ignore tiny sensor chatter, then low-pass the intentional rotation.
        if(Math.abs(da)<.28)da=0;
        da=Math.max(-8,Math.min(8,da));
        // Looking right should reveal the right side of the world. Reverse only the
        // device-orientation yaw; finger dragging keeps its existing grab direction.
        this._panoYawVelocity=(Number(this._panoYawVelocity)||0)*.58 - da*.42;
        if(Math.abs(this._panoYawVelocity)<.08)this._panoYawVelocity=0;
        const panoLandscape=this._isFinitePanorama() && (global.innerWidth||0)>(global.innerHeight||0);
        if(!panoLandscape){
          this._panoSensorYaw=(Number(this._panoSensorYaw)||0)+this._panoYawVelocity*.72;
        }else{
          this._panoSensorYaw=0;
          this._panoYawVelocity=0;
        }

        if(this._isFinitePanorama() && !panoLandscape){
          // Panorama has real edges. Clamp the CAMERA STATE itself, not only the
          // rendered backgroundPosition. This prevents invisible sensor rotation
          // from accumulating beyond an edge and makes reverse rotation respond
          // immediately.
          const manualYaw=Number(this._panoYaw)||0;
          const totalYaw=manualYaw+(Number(this._panoSensorYaw)||0);
          const clampedYaw=Math.max(-180,Math.min(180,totalYaw));
          if(clampedYaw!==totalYaw){
            this._panoSensorYaw=clampedYaw-manualYaw;
            // Do not keep inertial/smoothed velocity pushing into the hard edge.
            if((clampedYaw>=180 && this._panoYawVelocity>0) ||
               (clampedYaw<=-180 && this._panoYawVelocity<0)){
              this._panoYawVelocity=0;
            }
          }
        }

        const db=beta-(Number(this._motionBaseBeta)||0);
        const panoLandscapePitch=this._isFinitePanorama() && (global.innerWidth||0)>(global.innerHeight||0);
        // In landscape panorama the visible vertical crop is modest. Use a small
        // dead-zone and faster response so a small physical tilt reaches it.
        const pitchDeadZone=panoLandscapePitch?.7:2.6;
        const pitchDead=Math.abs(db)<pitchDeadZone?0:Math.sign(db)*(Math.abs(db)-pitchDeadZone);
        const pitchGain=panoLandscapePitch?.82:.32;
        const pitchLimit=panoLandscapePitch?24:14;
        const targetPitch=Math.max(-pitchLimit,Math.min(pitchLimit,pitchDead*pitchGain));
        const pitchFollow=panoLandscapePitch?.22:.09;
        this._panoSensorPitch=(Number(this._panoSensorPitch)||0)+(targetPitch-(Number(this._panoSensorPitch)||0))*pitchFollow;
        if(this._isFinitePanorama()){
          if(!this._panoMotionRenderRAF){
            this._panoMotionRenderRAF=requestAnimationFrame(()=>{
              this._panoMotionRenderRAF=0;
              if(this._isFinitePanorama())this._render360Background();
            });
          }
        }else{
          this._render360Background();
        }
        if(Math.abs(da)>.35 || Math.abs(db)>3.2)this._show360ViewLockControl();
      },{passive:true});
    }
    _show360ViewLockControl(){
      const b=this.els?.panoViewLock;if(!b||!this._isSpatialBackground())return;
      b.hidden=false;
      b.classList.toggle('is-locked',Boolean(this._panoViewLocked));
      b.setAttribute('aria-pressed',this._panoViewLocked?'true':'false');
      b.setAttribute('aria-label',this._panoViewLocked?'360°視点固定を解除':'360°視点を固定');
      b.textContent=this._panoViewLocked?'◉':'◎';
      clearTimeout(this._panoViewLockHideTimer);
      if(!this._panoViewLocked){
        this._panoViewLockHideTimer=setTimeout(()=>{
          if(!this._panoViewLocked && b)b.hidden=true;
        },2600);
      }
    }
    _set360ViewLocked(locked){
      locked=Boolean(locked);
      if(locked===Boolean(this._panoViewLocked)){this._show360ViewLockControl();return;}
      if(locked){
        // Bake the live sensor offset into the manual camera so freezing never jumps.
        this._panoYaw=(Number(this._panoYaw)||0)+(Number(this._panoSensorYaw)||0);
        this._panoPitch=Math.max(-40,Math.min(40,(Number(this._panoPitch)||0)+(Number(this._panoSensorPitch)||0)));
      }
      this._panoSensorYaw=0;this._panoSensorPitch=0;this._panoYawVelocity=0;
      this._motionLastHeading=null;this._motionBaseBeta=null;
      this._panoViewLocked=locked;
      this._render360Background();
      this._show360ViewLockControl();
    }
    _reset360Home(){
      this._panoYaw=Number(this.backgroundState?.homeYaw)||0;
      this._panoPitch=Number(this.backgroundState?.homePitch)||0;
      this._motionLastHeading=null;this._motionBaseBeta=null;
      this._panoSensorYaw=0;this._panoSensorPitch=0;this._panoYawVelocity=0;
      this._render360Background();
    }
    _bindSpatialViewportStability(){
      if(this._spatialViewportBound)return;
      this._spatialViewportBound=true;
      let lastW=global.innerWidth||0,lastH=global.innerHeight||0,timer=0;
      const settle=()=>{
        clearTimeout(timer);
        timer=setTimeout(()=>{
          const w=global.innerWidth||0,h=global.innerHeight||0;
          if(w===lastW && h===lastH)return;
          if(this._isSpatialBackground()){
            this._panoYaw=(Number(this._panoYaw)||0)+(Number(this._panoSensorYaw)||0);
            this._panoPitch=Math.max(-40,Math.min(40,(Number(this._panoPitch)||0)+(Number(this._panoSensorPitch)||0)));
            if(this._isFinitePanorama()){
              this._panoYaw=Math.max(-180,Math.min(180,this._panoYaw));
              if(w>h)this._panoYaw=0;
            }
            this._panoSensorYaw=0;this._panoSensorPitch=0;this._panoYawVelocity=0;
            this._motionLastHeading=null;this._motionBaseBeta=null;
            requestAnimationFrame(()=>requestAnimationFrame(()=>{
              if(this._isSpatialBackground())this._render360Background();
            }));
          }
          lastW=w;lastH=h;
        },120);
      };
      this._on(global,'resize',settle,true);
      this._on(global,'orientationchange',settle,true);
    }

    _render360Background(){
      if(!this._isSpatialBackground())return;
      const layer=this._currentBackgroundLayer(); if(!layer)return;
      const yaw=(Number(this._panoYaw)||0)+(Number(this._panoSensorYaw)||0);
      const pitch=Math.max(-40,Math.min(40,(Number(this._panoPitch)||0)+(Number(this._panoSensorPitch)||0)));
      // 360° repeats forever; Panorama is finite and stops at the image edges.
      const rawX=50 + yaw/3.6;
      const panoLandscape=this._isFinitePanorama() && (global.innerWidth||0)>(global.innerHeight||0);
      // A finite panorama that already fits horizontally in landscape should not
      // make the reader manually re-center it. Keep X centered; pitch/Y remains live.
      const x=panoLandscape?50:(this._isFinitePanorama()?Math.max(0,Math.min(100,rawX)):rawX);
      const y=Math.max(0,Math.min(100,50 - pitch*.95));
      const grabX=this._is360Background()?(Number(this._panoGrabX)||0):0;
      const panoPortrait=this._isFinitePanorama() &&
        Boolean(global.matchMedia?.('(orientation: portrait)').matches);
      let panoGrabX=panoPortrait?(Number(this._panoFiniteGrabX)||0):0;
      let panoRenderX=x;
      if(panoPortrait){
        const layerW=Number(layer.clientWidth)||Number(this.els?.stage?.clientWidth)||Number(global.innerWidth)||0;
        const layerH=Number(layer.clientHeight)||Number(this.els?.stage?.clientHeight)||Number(global.innerHeight)||0;
        const src=String(this.backgroundState?.src||'');

        this._panoRatioCache=this._panoRatioCache||new Map();
        const applyCombinedClamp=(ratio)=>{
          if(!(ratio>0)||!(layerW>0)||!(layerH>0))return;

          // Portrait panorama CSS: background-size:auto 108%.
          const renderedW=layerH*1.08*ratio;
          if(renderedW<=layerW){
            panoRenderX=50;
            panoGrabX=0;
            this._panoFiniteGrabX=0;
            this._panoSensorYaw=0;
            return;
          }

          // CSS percentage positioning:
          // offset = (container - image) * percentage / 100.
          // Add TRUE GRAB pixels, then clamp the FINAL composed camera.
          const minOffset=layerW-renderedW; // right image edge == viewport right
          const maxOffset=0;                // left image edge == viewport left
          const baseOffset=(layerW-renderedW)*(panoRenderX/100);
          const desiredOffset=baseOffset+panoGrabX;
          const clampedOffset=Math.max(minOffset,Math.min(maxOffset,desiredOffset));

          // Bake only the overflow correction into TRUE GRAB. This means motion
          // + swipe can never reveal outside the image, and reversing responds
          // immediately instead of paying back invisible overshoot.
          const correction=clampedOffset-desiredOffset;
          if(Math.abs(correction)>.01){
            panoGrabX+=correction;
            this._panoFiniteGrabX=panoGrabX;

            // Finite panorama must never accumulate invisible sensor rotation
            // beyond an image edge. Preserve the visible camera by baking the
            // current sensor yaw into manual yaw, then reset sensor integration.
            // Reversing the phone therefore responds immediately and the
            // available motion range never shrinks after repeated turns.
            // HOLD the composed camera at the real image edge.
            // Do not zero/rebase sensorYaw here: doing that while the device is
            // still physically turned teleports the camera back toward the last
            // swipe landmark and creates an endless edge->landmark loop.
            // The final pixel clamp above is the sole edge authority; velocity
            // is stopped, while sensor orientation remains continuous so
            // reversing the device moves away from the edge immediately.
            this._panoYawVelocity=0;
          }
        };

        const cached=Number(this._panoRatioCache.get(src));
        if(cached>0){
          applyCombinedClamp(cached);
        }else if(src && !this._panoRatioCache.has(src) && this.backgroundState?.mediaType!=='video'){
          this._panoRatioCache.set(src,-1);
          const probe=new Image();
          probe.onload=()=>{
            const ratio=(probe.naturalWidth&&probe.naturalHeight)
              ?probe.naturalWidth/probe.naturalHeight:0;
            this._panoRatioCache.set(src,ratio||0);
            if(this.backgroundState?.src===src)this._render360Background();
          };
          probe.onerror=()=>this._panoRatioCache.set(src,0);
          probe.src=src;
        }
      }
      const position=this._is360Background()
        ?`calc(${x}% + ${grabX}px) ${y}%`
        :(panoPortrait?`calc(${panoRenderX}% + ${panoGrabX}px) ${y}%`:`${x}% ${y}%`);
      // At a finite edge the sensor may continue firing while the visible camera
      // is stationary. Avoid repeating an identical DOM style write.
      if(layer.style.backgroundPosition!==position){
        layer.style.backgroundPosition=position;
      }
      if(this.backgroundState?.mediaType==='video')this._positionBackgroundVideo(layer,this.backgroundState,position);
    }
    _bind360Gestures(){
      if(this._panoGesturesBound)return;this._panoGesturesBound=true;
      let drag=null;
      const isHorizontalPast=()=>this.currentScene?.presentation?.text?.writingMode==='vertical-rl'
        && !this._hasCredits(this.currentScene?.presentation);
      this._on(this.els.stage,'pointerdown',(e)=>{
        if(!this._isSpatialBackground()||e.target.closest('button,a,input,select,textarea,[contenteditable],.sp-page-ring'))return;
        if(this._isFinitePanorama()){
          // Sensor -> finger handoff. Preserve the exact visible camera, then
          // make that view the new neutral sensor origin before TRUE GRAB starts.
          this._panoYaw=(Number(this._panoYaw)||0)+(Number(this._panoSensorYaw)||0);
          this._panoSensorYaw=0;
          this._panoYawVelocity=0;
          this._motionLastHeading=null;
          this._motionBaseBeta=null;
        }
        drag={
          x:e.clientX,y:e.clientY,
          yaw:Number(this._panoYaw)||0,pitch:Number(this._panoPitch)||0,
          grabX:Number(this._panoGrabX)||0,
          panoGrabX:Number(this._panoFiniteGrabX)||0,
          moved:false,id:e.pointerId,startedAt:performance.now()
        };
        try{this.els.stage.setPointerCapture?.(e.pointerId);}catch(_){}
      },true);
      this._on(this.els.stage,'pointermove',(e)=>{
        if(!drag||!this._isSpatialBackground())return;
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        const distance=Math.hypot(dx,dy);
        if(distance>5)drag.moved=true;
        if(!drag.moved)return;
        if(e.cancelable)e.preventDefault();
        e.stopPropagation?.();e.stopImmediatePropagation?.();

        // V1.5: every ordinary drag belongs to the panorama while the finger is
        // down. A fast, long flick in the established PAST direction is decided
        // only on release, so slow exploration remains predictable.
        const panoLandscape=this._isFinitePanorama() && (global.innerWidth||0)>(global.innerHeight||0);
        if(!panoLandscape){
          // 360° landscape needs a larger visual turn per finger travel than the
          // portrait/default grab. Motion-sensor sensitivity is intentionally unchanged.
          const is360=this._is360Background();
          const panoPortrait=this._isFinitePanorama() &&
            Boolean(global.matchMedia?.('(orientation: portrait)').matches);
          if(is360){
            // True grab: the point under the finger/mouse follows it 1:1.
            this._panoGrabX=drag.grabX+dx;
          }else if(panoPortrait){
            // ONE shared camera: convert the finger's pixel travel directly into
            // panoYaw while the finger is moving. There is no temporary pixel
            // camera to "bake" on release, so release cannot jump.
            const layer=this._currentBackgroundLayer();
            const layerW=Number(layer?.clientWidth)||Number(this.els?.stage?.clientWidth)||Number(global.innerWidth)||0;
            const layerH=Number(layer?.clientHeight)||Number(this.els?.stage?.clientHeight)||Number(global.innerHeight)||0;
            const src=String(this.backgroundState?.src||'');
            const ratio=Number(this._panoRatioCache?.get(src))||0;
            const renderedW=(ratio>0&&layerH>0)?layerH*1.08*ratio:0;
            const travel=renderedW-layerW;
            if(travel>0){
              // rawX = 50 + yaw/3.6 and CSS position spans `travel` pixels.
              // This maps finger dx to exactly dx rendered pixels.
              this._panoYaw=drag.yaw-(dx/travel)*360;
              this._panoFiniteGrabX=0;
            }else{
              this._panoFiniteGrabX=drag.panoGrabX+dx;
            }
          }else{
            this._panoYaw=this._isFinitePanorama()
              ?Math.max(-180,Math.min(180,drag.yaw-dx*.46))
              :(drag.yaw-dx*.46);
          }
        }else{
          this._panoYaw=0;
        }
        // Landscape finite panorama only exposes the small vertical crop created
        // by cover, so make pitch follow the finger much more directly. PAST
        // thresholds/direction remain untouched.
        const pitchDragGain=panoLandscape?.62:.20;
        this._panoPitch=Math.max(-40,Math.min(40,drag.pitch+dy*pitchDragGain));
        this._render360Background();
        this._show360ViewLockControl();
      },true);
      const end=(e)=>{
        if(!drag)return;
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        const elapsed=Math.max(1,performance.now()-drag.startedAt);
        const horizontal=isHorizontalPast();
        const amount=horizontal?-dx:dy;
        const directional=horizontal
          ? (dx<0 && Math.abs(dx)>Math.abs(dy)*1.15)
          : (dy>0 && Math.abs(dy)>Math.abs(dx)*1.15);
        // Keep PAST intentional: it must be both a meaningful travel distance
        // and a flick. This preserves the same direction on every Scene without
        // stealing ordinary slow panorama drags.
        const pastDistance=Math.max(60,Number(this.options.swipeThreshold)||0);
        const velocity=amount/elapsed; // CSS px per ms in the PAST direction.
        // PAST is an intentional flick gesture, independent of whether a finite
        // panorama camera has already reached its image edge.
        const pastGesture=Boolean(drag.moved && this.options.allowPrevious
          && directional && amount>=pastDistance && velocity>=.42);
        if(drag.moved){
          this._panoSuppressClickUntil=performance.now()+90;
          e.preventDefault?.();e.stopPropagation?.();e.stopImmediatePropagation?.();
          if(pastGesture){
            // PAST is navigation, not a camera move. Undo the temporary panorama
            // travel made while judging the gesture before opening History.
            this._panoYaw=drag.yaw;
            this._panoPitch=drag.pitch;
            this._render360Background();
            this.openHistory({dragDistance:amount});
          }
        }
        try{
          if(this.els.stage.hasPointerCapture?.(drag.id))this.els.stage.releasePointerCapture?.(drag.id);
        }catch(_){}
        if(this._isFinitePanorama()){
          // The drag already moved the shared panoYaw camera 1:1.
          // Release only re-arms the sensor from this exact visible position.
          this._panoFiniteGrabX=0;
          this._panoSensorYaw=0;
          this._panoYawVelocity=0;
          this._motionLastHeading=null;
          this._motionBaseBeta=null;
        }
        drag=null;
        if(this._isFinitePanorama())requestAnimationFrame(()=>this._render360Background());
        requestAnimationFrame(()=>{ this._panoSuppressClickUntil=0; });
      };
      this._on(this.els.stage,'pointerup',end,true);
      this._on(this.els.stage,'pointercancel',end,true);
      // iPhone Safari can lose pointerup when a Scene transition swaps visual
      // layers. Clear stale drag state so the following Scene always accepts swipe.
      this._on(global,'blur',()=>{drag=null;},true);
    }

    _applyBackgroundForIndex(index) {
      const next = this._backgroundStateAt(index);
      const previous = this.backgroundState;
      const sceneBg = this.document?.scenes?.[index]?.presentation?.background || null;
      const transition = sceneBg?.transition || next.transition || 'fade';
      const exit = sceneBg?.exit || 'auto';
      const srcChanged = !previous || previous.src !== next.src || previous.mediaType !== next.mediaType;
      const nextMotion = next.motion;
      const carryMotion = nextMotion?.continuity === 'carry'
        && previous?.motion?.type === nextMotion?.type
        && this.backgroundMotionEpoch > 0;
      const motionPhase = carryMotion ? Math.max(0, performance.now() - this.backgroundMotionEpoch) : 0;
      if (nextMotion?.type && nextMotion.type !== 'none' && !carryMotion) this.backgroundMotionEpoch = performance.now();
      if (!nextMotion || nextMotion.type === 'none') this.backgroundMotionEpoch = 0;

      this._resetBackgroundRuntime();
      this._disposeBackgroundVideo(this._nextBackgroundLayer());
      this.backgroundState = next;
      this.host.classList.toggle('sp-bg-360-active', this._is360Background(next));
      this.host.classList.toggle('sp-bg-panorama-active', this._isFinitePanorama(next));
      if(this._isSpatialBackground(next)){
        // Reader gaze carries only between consecutive Scenes of the same spatial mode.
        const enteringSpatial=previous?.projection!==next?.projection;
        if(this._panoYaw==null || enteringSpatial)this._reset360Home();
        this._bind360Gestures(); this._bind360Motion(); this._bindSpatialViewportStability();
      } else {
        this._motionLastHeading=null; this._panoYawVelocity=0;
        this._panoViewLocked=false;
        clearTimeout(this._panoViewLockHideTimer);
        if(this.els?.panoViewLock)this.els.panoViewLock.hidden=true;
      }
      const leavingBackground = Boolean(previous?.src) && !next.src && srcChanged;
      // Keep the outgoing layer drawable until its exit animation completes.
      this.host.classList.toggle('sp-has-background', Boolean(next.src) || leavingBackground);

      if (srcChanged) this._swapBackground(next, transition, exit, motionPhase, leavingBackground);
      else this._styleCurrentBackground(next, Boolean(sceneBg?.motion), motionPhase);

      if(this._isSpatialBackground(next)){
        requestAnimationFrame(()=>{ if(this._isSpatialBackground())this._render360Background(); });
      }
      this._applyBackgroundOverlays(next);
      this._runBackgroundReveal(sceneBg?.reveal, transition);
      emit(this.host, 'sceneplayer:backgroundchange', { index, scene: this.currentScene, background: { ...next }, srcChanged });
    }

    _currentBackgroundLayer() {
      return this.backgroundLayerIndex === 0 ? this.els.bgA : this.els.bgB;
    }

    _nextBackgroundLayer() {
      return this.backgroundLayerIndex === 0 ? this.els.bgB : this.els.bgA;
    }

    _swapBackground(state, transition, exit = 'auto', motionPhase = 0, clearHostAfter = false) {
      const current = this._currentBackgroundLayer();
      const incoming = this._nextBackgroundLayer();
      const transitionDuration=Math.min(10000,Math.max(0,asNumber(state.transitionDuration,700)));
      incoming.style.setProperty('--sp-bg-transition-duration',`${transitionDuration}ms`);
      current.style.setProperty('--sp-bg-transition-duration',`${transitionDuration}ms`);
      this._prepareBackgroundLayer(incoming, state, motionPhase);

      const mode = ['fade','cut','flash','glitch'].includes(transition) ? transition : 'fade';
      this.host.dataset.bgTransition = mode;
      incoming.classList.add('is-current');
      current.classList.remove('is-current');
      this._applyBackgroundExit(current, exit, transitionDuration);

      if (mode === 'cut') {
        incoming.classList.add('sp-bg-cut');
        requestAnimationFrame(() => incoming.classList.remove('sp-bg-cut'));
      } else if (mode === 'flash') {
        this.els.bgFlash.classList.remove('is-active');
        void this.els.bgFlash.offsetWidth;
        this.els.bgFlash.classList.add('is-active');
        this._backgroundTimeout(() => this.els.bgFlash.classList.remove('is-active'), 520);
      } else if (mode === 'glitch') {
        this.host.classList.add('sp-bg-glitching');
        this._backgroundTimeout(() => this.host.classList.remove('sp-bg-glitching'), 560);
      }

      this.backgroundLayerIndex = this.backgroundLayerIndex === 0 ? 1 : 0;
      this._styleCurrentBackground(state, true, motionPhase);
      const hasCustomExit=!['auto','fade'].includes(exit);
      this._backgroundTimeout(() => {
        this._disposeBackgroundVideo(current);
        current.style.backgroundImage = '';
        current.className = current.classList.contains('sp-bg-a') ? 'sp-bg-layer sp-bg-a' : 'sp-bg-layer sp-bg-b';
        if(clearHostAfter) this.host.classList.remove('sp-has-background');
      }, mode === 'cut' && !hasCustomExit ? 20 : transitionDuration+120);
    }

    _disposeBackgroundVideo(layer) {
      const video=layer?.querySelector('video.sp-background-video');
      if(video){clearInterval(video._ahLoopWatch);video._ahLoopWatch=null;video.onseeked=null;video.pause();video.removeAttribute('src');video.load();video.remove();}
    }

    _positionBackgroundVideo(layer,state,position) {
      const video=layer?.querySelector('video.sp-background-video');
      if(!video)return;
      const pano=state?.projection==='panorama';
      if(!pano){Object.assign(video.style,{inset:'0',width:'100%',height:'100%',transform:'none',objectFit:state?.fit==='contain'?'contain':'cover',objectPosition:position||'center center'});return;}
      const m=String(position||'50% 50%').match(/^(?:calc\(\s*)?(-?[\d.]+)%(?:\s*\+\s*(-?[\d.]+)px\s*\))?\s+(-?[\d.]+)%$/);
      const x=m?Number(m[1]):50, dx=m?Number(m[2]||0):0, y=m?Number(m[3]):50;
      Object.assign(video.style,{inset:'auto',left:`calc(${x}% + ${dx}px)`,top:`${y}%`,width:'auto',height:'108%',maxWidth:'none',maxHeight:'none',objectFit:'fill',transform:`translate(${-x}%,${-y}%)`});
    }

    _syncBackgroundVideo(layer,state) {
      if(!layer)return;
      if(!state.src || state.mediaType!=='video'){this._disposeBackgroundVideo(layer);return;}
      let video=layer.querySelector('video.sp-background-video');
      if(!video || video.getAttribute('src')!==state.src){
        this._disposeBackgroundVideo(layer);
        video=this.options.takePreloadedBackgroundVideo?.(state.src)||document.createElement('video');video.className='sp-background-video';
        video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;
        video.setAttribute('playsinline','');video.setAttribute('muted','');video.setAttribute('aria-hidden','true');
        Object.assign(video.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
        video.preload='metadata';if(video.getAttribute('src')!==state.src)video.src=state.src;layer.prepend(video);
        video.addEventListener('loadedmetadata',()=>{
          if(!video.isConnected || !video.videoWidth || !video.videoHeight)return;
          this._panoRatioCache=this._panoRatioCache||new Map();
          this._panoRatioCache.set(state.src,video.videoWidth/video.videoHeight);
          if(this.backgroundState?.src===state.src && this.backgroundState?.projection==='panorama')this._render360Background();
        });
      }
      layer.style.backgroundImage='none';
      this._positionBackgroundVideo(layer,state,state.projection==='panorama'?'50% 50%':state.position);
      const cfg=state.video||{};
      // A continuity command belongs to the entering Scene, not inherited style.
      const sceneIndex=this.index;
      const command=this.document?.scenes?.[sceneIndex]?.presentation?.background?.video?.continuity||'carry';
      const entered=video._ahVideoScene!==sceneIndex;
      video._ahVideoScene=sceneIndex;
      if(entered){video._ahCycleDone=false;video._ahLastTime=null;video._ahVideoFailed=false;}
      if(entered){
        if(command==='restart'||command==='resume')video._ahScenePaused=false;
        if(command==='pause')video._ahScenePaused=true;
      }
      const restart=entered&&command==='restart';
      const mode=['loop','hold','freeze','next'].includes(cfg.mode)?cfg.mode:'loop';
      const start=Math.max(0,Number(cfg.start)||0), end=cfg.end==null?null:Math.max(start+0.1,Number(cfg.end)||0);
      const key=JSON.stringify([mode,start,end]);
      const changed=video._ahVideoKey!==key || restart;
      video._ahVideoKey=key;
      if(changed){video._ahPendingSeek=true;video._ahCycleDone=false;video._ahLastTime=null;}
      video._ahVideoConfig=cfg;
      video.muted=cfg.muted!==false || !this.audioPlaybackArmed || this.muted;
      video.volume=Math.max(0,Math.min(1,Number(cfg.volume??1)||0));
      video.playbackRate=Math.max(.25,Math.min(2,Number(cfg.speed)||1));
      video.loop=mode==='loop' && start===0 && end===null && (!cfg.autoSync || cfg.autoSync==='scene');
      // iOS panorama: use explicit loop boundaries rather than native WebM looping.
      const iosPanoramaLoop=mode==='loop' && state.projection==='panorama' && (/iPad|iPhone|iPod/.test(navigator.userAgent)|| (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1));
      clearInterval(video._ahLoopWatch);video._ahLoopWatch=null;video.onseeked=null;
      if(iosPanoramaLoop)video.loop=false;
      video.onerror=()=>{video._ahVideoFailed=true;};
      const bounds=()=>{const d=Number.isFinite(video.duration)?video.duration:Infinity;const a=Math.min(start,Math.max(0,d-.05));return [a,Math.min(end??d,d)];};
      const play=()=>{if(!this.ended && video.isConnected && mode!=='freeze' && !video._ahHeld && !video._ahScenePaused)video.play()?.catch(()=>{if(!video.isConnected)return;video.muted=true;video.play()?.catch(()=>{video._ahVideoFailed=true;});});};
      const init=()=>{const [a]=bounds();if(video._ahPendingSeek){video._ahPendingSeek=false;video._ahHeld=false;try{video.currentTime=a;}catch(_){}}if(mode==='freeze'||video._ahScenePaused)video.pause();else play();};
      const finish=()=>{if(video._ahHeld||video._ahScenePaused)return;video._ahCycleDone=true;const [a,b]=bounds();if(mode==='loop'){try{video.currentTime=a;}catch(_){}play();return;}video._ahHeld=true;video.pause();if(Number.isFinite(b)&&video.currentTime>b)try{video.currentTime=b;}catch(_){}if(mode==='next' && !(this.auto && cfg.autoSync && cfg.autoSync!=='scene') && this._currentBackgroundLayer()===layer && this.backgroundState?.src===state.src && !this.ended){const idx=this.index;queueMicrotask(()=>{if(this.index===idx && video.isConnected && this._currentBackgroundLayer()===layer)this.next();});}};
      video.onloadedmetadata=init;
      video.ontimeupdate=()=>{if(mode==='freeze'||video._ahScenePaused)return;const [,b]=bounds();if(video.loop && video._ahLastTime!=null && video.currentTime+0.05<video._ahLastTime && !video.seeking)video._ahCycleDone=true;video._ahLastTime=video.currentTime;if(!video.loop && video.currentTime>=b)finish();};
      video.onended=finish;
      if(iosPanoramaLoop){
        const active=()=>video.isConnected && !this.ended && !document.hidden && this._currentBackgroundLayer()===layer && !video._ahScenePaused && !video._ahHeld && !video.error;
        video.onseeked=()=>{if(active() && video.paused)play();};
        let last=-1, still=0, attempts=0;
        video._ahLoopWatch=setInterval(()=>{
          if(!video.isConnected || this.ended){clearInterval(video._ahLoopWatch);video._ahLoopWatch=null;return;}
          if(!active() || video.seeking){still=0;return;}
          const t=video.currentTime, [,b]=bounds();
          if(Math.abs(t-last)>.02){still=0;attempts=0;}else still++;
          last=t;
          if(attempts>=3 || still<3 || !Number.isFinite(b))return;
          if(video.ended || t>=b-.15){attempts++;still=0;finish();}
          else if(video.paused && video.readyState>=2){attempts++;still=0;play();}
        },250);
      }
      if(video.readyState>=1)init();else if(mode!=='freeze')play();

    }

    _prepareBackgroundLayer(layer, state, motionPhase = 0) {
      layer.getAnimations?.().forEach(animation=>animation.cancel());
      layer.className = layer.classList.contains('sp-bg-a') ? 'sp-bg-layer sp-bg-a' : 'sp-bg-layer sp-bg-b';
      layer.style.backgroundImage = state.src ? `url("${String(state.src).replace(/"/g, '\"')}")` : 'none';
      this._syncBackgroundVideo(layer,state);
      layer.style.backgroundSize = state.fit === 'contain' ? 'contain' : 'cover';
      layer.style.backgroundPosition = state.position || 'center center';
      if(state.projection==='360'){layer.style.backgroundSize='auto 138%';layer.style.backgroundRepeat='repeat-x';}
      else if(state.projection==='panorama'){layer.style.backgroundSize='auto 108%';layer.style.backgroundRepeat='no-repeat';}
      else layer.style.backgroundRepeat='no-repeat';
      {
        const filters = [];
        const blur = Math.max(0, asNumber(state.blur, 0));
        const monochrome = clamp(asNumber(state.textures?.monochrome, 0), 0, 1);
        if (blur > 0) filters.push(`blur(${blur}px)`);
        if (monochrome > 0) filters.push(`grayscale(${monochrome})`);
        layer.style.filter = filters.join(' ');
      }
      this._applyBackgroundMotion(layer, state.motion, motionPhase);
    }

    _styleCurrentBackground(state, resetMotion, motionPhase = 0) {
      const layer = this._currentBackgroundLayer();
      if (!layer) return;
      this._syncBackgroundVideo(layer,state);
      layer.style.backgroundSize = state.fit === 'contain' ? 'contain' : 'cover';
      // V1.4: a continuing 360° background owns its live backgroundPosition.
      // Resetting it to center here caused a one-frame flash/jump when advancing
      // after the reader had looked around. Flat backgrounds keep legacy behavior.
      if(state.projection==='360'){
        layer.style.backgroundSize='auto 138%';
        layer.style.backgroundRepeat='repeat-x';
      }else if(state.projection==='panorama'){
        layer.style.backgroundSize='auto 108%';
        layer.style.backgroundRepeat='no-repeat';
        this._render360Background();
      }else{
        layer.style.backgroundPosition = state.position || 'center center';
        layer.style.backgroundRepeat='no-repeat';
      }
      {
        const filters = [];
        const blur = Math.max(0, asNumber(state.blur, 0));
        const monochrome = clamp(asNumber(state.textures?.monochrome, 0), 0, 1);
        if (blur > 0) filters.push(`blur(${blur}px)`);
        if (monochrome > 0) filters.push(`grayscale(${monochrome})`);
        layer.style.filter = filters.join(' ');
      }
      if (resetMotion) this._applyBackgroundMotion(layer, state.motion, motionPhase);
      if(state.projection==='360')this._render360Background();
    }

    _applyBackgroundExit(layer, exit, duration) {
      const type=['auto','fade','dark','light','blur','zoomOut','zoomIn','afterimage'].includes(exit)?exit:'auto';
      if(type==='auto'||type==='fade'||duration<=0||!layer?.animate)return;
      const computed=getComputedStyle(layer);
      const transform=computed.transform==='none'?'scale(1.001)':computed.transform;
      const filter=computed.filter==='none'?'':computed.filter;
      const addFilter=value=>`${filter} ${value}`.trim();
      let frames=[{opacity:computed.opacity||1,transform,filter:filter||'none'},{opacity:0,transform,filter:filter||'none'}];
      if(type==='dark')frames[1]={opacity:0,transform,filter:addFilter('brightness(0)')};
      if(type==='light')frames[1]={opacity:0,transform:`${transform} scale(1.015)`,filter:addFilter('brightness(2) blur(2px)')};
      if(type==='blur')frames[1]={opacity:0,transform:`${transform} scale(1.025)`,filter:addFilter('blur(14px)')};
      if(type==='zoomOut')frames[1]={opacity:0,transform:`${transform} scale(.94)`,filter:addFilter('blur(1px)')};
      if(type==='zoomIn')frames[1]={opacity:0,transform:`${transform} scale(1.09)`,filter:addFilter('blur(1px)')};
      if(type==='afterimage')frames=[
        {offset:0,opacity:computed.opacity||1,transform,filter:filter||'none'},
        {offset:.22,opacity:.92,transform:`${transform} scale(1.008)`,filter:addFilter('brightness(1.75) contrast(1.15)')},
        {offset:1,opacity:0,transform:`${transform} scale(1.025)`,filter:addFilter('brightness(.55) blur(5px)')}
      ];
      layer.animate(frames,{duration:Math.max(120,duration),easing:'cubic-bezier(.37,0,.63,1)',fill:'forwards'});
    }

    _applyBackgroundMotion(layer, motion, motionPhase = 0) {
      layer.classList.remove('sp-motion-parallax','sp-motion-breath','sp-motion-slowZoom','sp-motion-zoomOut','sp-motion-panLeft','sp-motion-panRight','sp-motion-panUp','sp-motion-panDown','sp-motion-panUpLeft','sp-motion-panUpRight','sp-motion-panDownLeft','sp-motion-panDownRight');
      layer.style.removeProperty('--sp-bg-duration');
      layer.style.removeProperty('--sp-bg-scale-from');
      layer.style.removeProperty('--sp-bg-scale-to');
      layer.style.removeProperty('--sp-bg-pan');
      layer.style.removeProperty('--sp-bg-delay');
      if (!motion || !motion.type || motion.type === 'none') return;
      const type = ['parallax','breath','slowZoom','zoomOut','panLeft','panRight','panUp','panDown','panUpLeft','panUpRight','panDownLeft','panDownRight'].includes(motion.type) ? motion.type : null;
      if (!type) return;
      layer.classList.add(`sp-motion-${type}`);
      const defaultDuration = type === 'breath' ? 4200 : 6500;
      const defaultFrom = type === 'slowZoom' ? 1.0 : (type === 'zoomOut' ? 1.08 : 1.06);
      const defaultTo = type === 'slowZoom' ? 1.14 : (type === 'zoomOut' ? 1 : (type === 'breath' ? 1.11 : 1.08));
      const duration=Math.max(250,asNumber(motion.duration,defaultDuration));
      layer.style.setProperty('--sp-bg-duration', `${duration}ms`);
      layer.style.setProperty('--sp-bg-scale-from', String(asNumber(motion.scaleFrom, defaultFrom)));
      layer.style.setProperty('--sp-bg-scale-to', String(asNumber(motion.scaleTo, defaultTo)));
      layer.style.setProperty('--sp-bg-pan', `${asNumber(motion.pan, 9)}%`);
      if(motionPhase>0){
        const phase=(type==='breath'||type==='parallax')?motionPhase%duration:Math.min(motionPhase,duration);
        layer.style.setProperty('--sp-bg-delay',`${-phase}ms`);
      }
    }

    _applyBackgroundOverlays(state) {
      const isCinemaLight = this.document?.theme === 'cinema' && this.document?.appearance?.cinemaTone === 'light';
      const sceneTone = state?.tone === 'light' ? 'light' : (state?.tone === 'dark' ? 'dark' : null);
      const useLightWash = sceneTone ? sceneTone === 'light' : isCinemaLight;
      const themeDefaultDim = this.document?.theme === 'cinema' ? (useLightWash ? 0.72 : 0.34) : (useLightWash ? 0.64 : 0);
      // Rich Text Player v0.9: the veil belongs to an actual background image.
      // Editor refreshes call this path even on paper-only Scenes; applying the
      // cinema theme default there made the whole preview suddenly dark after
      // changing font/size/background/Scene image/etc.
      const hasBackground = Boolean(state?.src);
      const dim = hasBackground ? clamp(asNumber(state.dim, themeDefaultDim), 0, 1) : 0;
      this.els.veil.style.background = useLightWash
        ? `rgba(250,247,240,${dim})`
        : `rgba(0,0,0,${dim})`;

      const textures = state.textures || {};
      const grain = clamp(asNumber(textures.grain, 0), 0, 1);
      const scanline = clamp(asNumber(textures.scanline, 0), 0, 1);
      const vignette = clamp(asNumber(textures.vignette, 0), 0, 1);
      const monochrome = clamp(asNumber(textures.monochrome, 0), 0, 1);
      const glitch = clamp(asNumber(textures.glitch, 0), 0, 1);
      const blurTexture = clamp(asNumber(textures.blur, 0), 0, 1);
      this.els.bgTextures.style.setProperty('--sp-grain', grain);
      this.els.bgTextures.style.setProperty('--sp-scanline', scanline);
      this.els.bgTextures.style.setProperty('--sp-vignette', vignette);
      this.els.bgTextures.style.setProperty('--sp-texture-glitch', glitch);
      this.els.bgTextures.style.opacity = String(Math.max(grain, scanline, vignette, glitch, blurTexture));
      this.els.bgTextures.classList.toggle('has-texture-glitch', glitch > 0);
      this.els.bgTextures.style.backdropFilter = blurTexture > 0 ? `blur(${blurTexture * 4}px) grayscale(${monochrome})` : `grayscale(${monochrome})`;
      this.els.bgTextures.style.webkitBackdropFilter = this.els.bgTextures.style.backdropFilter;
    }

    _runBackgroundReveal(reveal, fallbackTransition) {
      if (!reveal || !reveal.type || reveal.type === 'none' || reveal.type === 'still') return;
      const type = ['intro','memory','ghost','flash'].includes(reveal.type) ? reveal.type : null;
      if (!type) return;
      const layer = this._currentBackgroundLayer();
      const duration = Math.max(0, asNumber(reveal.duration, 1000));
      const hold = Math.max(0, asNumber(reveal.hold, 0));
      const opacity = clamp(asNumber(reveal.opacity, 1), 0, 1);
      layer.style.setProperty('--sp-reveal-duration', `${duration}ms`);
      layer.style.setProperty('--sp-reveal-opacity', opacity);
      layer.classList.remove('sp-reveal-intro','sp-reveal-memory','sp-reveal-ghost','sp-reveal-flash');
      void layer.offsetWidth;
      layer.classList.add(`sp-reveal-${type}`);
      this._backgroundTimeout(() => layer.classList.remove(`sp-reveal-${type}`), duration + hold + 80);
      if (type === 'flash' && fallbackTransition !== 'flash') {
        this.els.bgFlash.classList.add('is-active');
        this._backgroundTimeout(() => this.els.bgFlash.classList.remove('is-active'), Math.min(520, duration || 520));
      }
    }

    _openSceneImage(src, alt='', options={}) {
      if (!src) return;
      let viewer = document.querySelector('.sp-scene-image-viewer');
      if (!viewer) {
        viewer = document.createElement('div');
        viewer.className = 'sp-scene-image-viewer';
        viewer.hidden = true;
        viewer.setAttribute('role','dialog');
        viewer.setAttribute('aria-modal','true');

        const shade = document.createElement('div');
        shade.className = 'sp-scene-image-viewer-shade';
        shade.setAttribute('aria-hidden','true');

        const frame = document.createElement('div');
        frame.className = 'sp-scene-image-viewer-frame';

        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'sp-scene-image-viewer-close';
        close.setAttribute('aria-label','Close image');
        close.textContent = '×';

        const img = document.createElement('img');
        img.className = 'sp-scene-image-viewer-img';
        img.alt = '';

        // Custom image pan / pinch zoom.
        // Native pinch was able to enlarge the image, but the enlarged image
        // stayed visually pinned.  We keep our own transform so a zoomed image
        // can be dragged left/right/up/down on iPhone as well.
        const viewState = {
          scale: 1,
          x: 0,
          y: 0,
          startScale: 1,
          startX: 0,
          startY: 0,
          startDistance: 0,
          startCenterX: 0,
          startCenterY: 0,
          dragging: false,
          moved: false,
          lastX: 0,
          lastY: 0,
          touchStartX: 0,
          touchStartY: 0,
          touchStartTime: 0,
          lastTapTime: 0,
          lastTapX: 0,
          lastTapY: 0,
          multiTouch: false
        };

        const viewportSize = () => ({
          w: Math.max(1, frame.clientWidth),
          h: Math.max(1, frame.clientHeight)
        });

        // V106 — keep authored VIEW POINT framing and reader fullscreen freedom separate.
        // VIEW POINT starts in the V104 image-bounded viewport so portrait manga
        // keeps the same composition on phone / tablet / PC. Plain fullscreen uses
        // the whole device viewport from the start.
        const fitViewerFrame = () => {
          const host = viewer.getBoundingClientRect();
          const nw = Math.max(1, img.naturalWidth || 1);
          const nh = Math.max(1, img.naturalHeight || 1);
          const availW = Math.max(1, host.width - 28);
          const availH = Math.max(1, host.height - 36);
          const fit = Math.min(availW / nw, availH / nh);
          img.style.width = `${Math.max(1,nw*fit)}px`;
          img.style.height = `${Math.max(1,nh*fit)}px`;
          if (frame._sceneImageMode === 'viewPoint') {
            frame.style.setProperty('--sp-image-frame-w', `${Math.max(1,nw*fit)}px`);
            frame.style.setProperty('--sp-image-frame-h', `${Math.max(1,nh*fit)}px`);
            frame.classList.add('is-image-bounded');
          } else {
            frame.classList.remove('is-image-bounded');
            frame.style.removeProperty('--sp-image-frame-w');
            frame.style.removeProperty('--sp-image-frame-h');
          }
        };
        frame._fitSceneImageFrame = fitViewerFrame;
        const unlockViewPointCanvas = () => {
          if (frame._sceneImageMode !== 'viewPoint') return;
          // V108 — the moment the reader manually zooms/pans, authored VIEW POINT
          // playback yields for the rest of this open viewer. Reader inspection must
          // never snap back to an authored point after a drag.
          frame._onViewPointManualControl?.();
          frame._sceneImageMode = 'viewPointFree';
          frame.classList.remove('is-image-bounded');
          frame.style.removeProperty('--sp-image-frame-w');
          frame.style.removeProperty('--sp-image-frame-h');
        };
        frame._unlockViewPointCanvas = unlockViewPointCanvas;

        const panBounds = () => {
          const vp = viewportSize();
          const baseW = Math.max(1, img.clientWidth);
          const baseH = Math.max(1, img.clientHeight);
          const scaledW = baseW * viewState.scale;
          const scaledH = baseH * viewState.scale;

          // Keep at least one edge of the image visible at all times and never
          // allow a zoomed image to be thrown completely off-screen.
          const maxX = Math.max(0, (scaledW - vp.w) / 2);
          const maxY = Math.max(0, (scaledH - vp.h) / 2);
          return { maxX, maxY };
        };

        const clampPan = () => {
          const { maxX, maxY } = panBounds();
          viewState.x = Math.max(-maxX, Math.min(maxX, viewState.x));
          viewState.y = Math.max(-maxY, Math.min(maxY, viewState.y));
        };

        let viewAnimTimer = 0;

        const applyView = ({animate=false} = {}) => {
          clampPan();
          clearTimeout(viewAnimTimer);
          img.classList.toggle('is-animating', animate);

          img.style.transform =
            `translate3d(${viewState.x}px, ${viewState.y}px, 0) scale(${viewState.scale})`;
          frame.classList.toggle('is-zoomed', viewState.scale > 1.01);

          if (animate) {
            viewAnimTimer = setTimeout(() => {
              img.classList.remove('is-animating');
            }, 280);
          }
        };

        const resetView = ({animate=false} = {}) => {
          viewState.scale = 1;
          viewState.x = 0;
          viewState.y = 0;
          viewState.dragging = false;
          viewState.moved = false;
          applyView({animate});
        };

        const distance = (a,b) => Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY);
        const center = (a,b) => ({
          x:(a.clientX+b.clientX)/2,
          y:(a.clientY+b.clientY)/2
        });

        const clampScale = (s) => Math.max(1, Math.min(5, s));

        const zoomAt = (clientX, clientY, nextScale, {animate=false} = {}) => {
          const vp = viewportSize();
          const oldScale = viewState.scale;
          const scale = clampScale(nextScale);
          if (Math.abs(scale - oldScale) < 0.001) return;

          // Preserve the image point under the finger while zooming.
          const dx = clientX - vp.w / 2;
          const dy = clientY - vp.h / 2;
          const ratio = scale / oldScale;
          viewState.x = dx - (dx - viewState.x) * ratio;
          viewState.y = dy - (dy - viewState.y) * ratio;
          viewState.scale = scale;
          applyView({animate});
        };

        frame.addEventListener('touchstart',(event)=>{
          // V109 — the close control must always win over zoom/pan gestures.
          if(event.target.closest?.('.sp-scene-image-viewer-close')) return;
          if(event.touches.length===2){
            viewState.multiTouch=true;
            frame._unlockViewPointCanvas?.();
            event.preventDefault();
            const c=center(event.touches[0],event.touches[1]);
            viewState.startDistance=distance(event.touches[0],event.touches[1]);
            viewState.startScale=viewState.scale;
            viewState.startX=viewState.x;
            viewState.startY=viewState.y;
            viewState.startCenterX=c.x;
            viewState.startCenterY=c.y;
            viewState.dragging=false;
            viewState.moved=true;
          }else if(event.touches.length===1){
            if(!viewState.multiTouch)viewState.multiTouch=false;
            const t=event.touches[0];
            viewState.touchStartX=t.clientX;
            viewState.touchStartY=t.clientY;
            viewState.touchStartTime=performance.now();
            viewState.moved=false;
            if(viewState.scale>1.01){
              frame._unlockViewPointCanvas?.();
              event.preventDefault();
              viewState.dragging=true;
              viewState.lastX=t.clientX;
              viewState.lastY=t.clientY;
            }
          }
        },{passive:false});

        frame.addEventListener('touchmove',(event)=>{
          if(event.touches.length===2){
            event.preventDefault();
            const nowDistance=distance(event.touches[0],event.touches[1]);
            const c=center(event.touches[0],event.touches[1]);
            const nextScale=clampScale(
              viewState.startScale * (nowDistance / Math.max(1,viewState.startDistance))
            );
            viewState.scale=nextScale;
            viewState.x=viewState.startX + (c.x-viewState.startCenterX);
            viewState.y=viewState.startY + (c.y-viewState.startCenterY);
            viewState.moved=true;
            applyView();
          }else if(event.touches.length===1){
            const t=event.touches[0];
            const totalDx=t.clientX-viewState.touchStartX;
            const totalDy=t.clientY-viewState.touchStartY;
            if(Math.hypot(totalDx,totalDy)>10)viewState.moved=true;

            const activePages=viewer._scenePages||[];
            const activeIndex=viewer._scenePageIndex||0;
            if(viewState.scale<=1.01 && activePages.length>1 && Math.abs(totalDx)>12 && Math.abs(totalDx)>Math.abs(totalDy)*1.15){
              const direction=viewer._scenePageDirection==='rtl'?'rtl':'ltr';
              const advances=direction==='rtl'?totalDx>0:totalDx<0;
              const target=activeIndex+(advances?1:-1);
              if(target>=0&&target<activePages.length){
                if(!viewState.pageDrag){
                  const underlay=document.createElement('img');underlay.src=activePages[target].src;underlay.alt='';underlay.setAttribute('aria-hidden','true');
                  const rect=img.getBoundingClientRect(),frameRect=frame.getBoundingClientRect();
                  underlay.style.position='absolute';underlay.style.left=`${rect.left-frameRect.left}px`;underlay.style.top=`${rect.top-frameRect.top}px`;
                  underlay.style.width=`${rect.width}px`;underlay.style.height=`${rect.height}px`;underlay.style.objectFit='contain';underlay.style.maxWidth='none';underlay.style.maxHeight='none';underlay.style.margin='0';underlay.style.pointerEvents='none';underlay.style.zIndex='1';
                  frame.insertBefore(underlay,img);img.style.zIndex='2';img.style.willChange='translate';
                  const left=rect.left-frameRect.left,sign=totalDx<0?1:-1,startOffset=sign>0?frame.clientWidth-left:-(left+rect.width);viewState.pageDrag={underlay,target,sign,startOffset,width:Math.max(frame.clientWidth,rect.width)};
                }
                const drag=viewState.pageDrag;if(drag.target!==target){drag.target=target;drag.underlay.src=activePages[target].src;drag.sign=totalDx<0?1:-1;const r=img.getBoundingClientRect(),fr=frame.getBoundingClientRect(),left=r.left-fr.left;drag.startOffset=drag.sign>0?frame.clientWidth-left:-(left+r.width);}
                const dx=Math.max(-drag.width,Math.min(drag.width,totalDx));img.style.translate=`${dx}px 0`;drag.underlay.style.translate=`${drag.startOffset+dx}px 0`;event.preventDefault();
              }
            }

            if(viewState.scale>1.01){
              event.preventDefault();
              viewState.x += t.clientX-viewState.lastX;
              viewState.y += t.clientY-viewState.lastY;
              viewState.lastX=t.clientX;
              viewState.lastY=t.clientY;
              applyView();
            }
          }
        },{passive:false});

        frame.addEventListener('touchend',(event)=>{
          if(event.touches.length===0){
            const now=performance.now();
            const duration=now-viewState.touchStartTime;
            const wasMoved=viewState.moved;
            const endTouch=event.changedTouches?.[0];
            const x=endTouch?.clientX ?? viewState.touchStartX;
            const y=endTouch?.clientY ?? viewState.touchStartY;
            const vertical=y-viewState.touchStartY;

            viewState.dragging=false;

            // Horizontal swipes turn pages only at fit scale; zoomed manga remains pannable.
            const activePages=viewer._scenePages||[],activeIndex=viewer._scenePageIndex||0,draggedPage=viewState.pageDrag;
            if(draggedPage){
              const dx=x-viewState.touchStartX,commit=Math.abs(dx)>Math.max(72,Math.min(240,draggedPage.width*.32))&&Math.abs(dx)>Math.abs(vertical)*1.2&&duration<900;
              draggedPage.underlay.remove();viewState.pageDrag=null;img.style.willChange='';img.style.zIndex='';
                if(commit){const advances=viewer._scenePageDirection==='rtl'?dx>0:dx<0,target=Math.max(0,Math.min(activePages.length-1,activeIndex+(advances?1:-1)));if(target!==activeIndex){if(frame.classList.contains('is-view-rec-playing')&&viewer._sceneOnPageChange){img.style.translate='';viewer._sceneOnPageChange(target);}else{viewer._scenePageIncomingOffset=draggedPage.startOffset+dx;viewer._sceneShowPage?.(target);img.style.translate='';viewer._sceneOnPageChange?.(target);}}else img.style.translate='';}
              else img.animate?.([{translate:`${dx}px 0`},{translate:'0 0'}],{duration:260,easing:'cubic-bezier(.22,1.28,.36,1)'}).finished.catch(()=>{}).then(()=>{img.style.translate='';});
              clearTimeout(frame._viewPointTapTimer);frame._viewPointSuppressClickUntil=now+500;viewState.multiTouch=false;return;
            }
            if(!viewState.multiTouch && viewState.scale<=1.01 && activePages.length>1 && Math.abs(x-viewState.touchStartX)>78 && Math.abs(x-viewState.touchStartX)>Math.abs(vertical)*1.2 && duration<700){
              clearTimeout(frame._viewPointTapTimer);frame._viewPointSuppressClickUntil=now+500;
              const dx=x-viewState.touchStartX,advances=(viewer._scenePageDirection==='rtl'?dx>0:dx<0);
              const targetPage=Math.max(0,Math.min(activePages.length-1,activeIndex+(advances?1:-1)));
              if(targetPage!==activeIndex){if(frame.classList.contains('is-view-rec-playing')&&viewer._sceneOnPageChange)viewer._sceneOnPageChange(targetPage);else{viewer._sceneShowPage?.(targetPage);viewer._sceneOnPageChange?.(targetPage);}}
              viewState.multiTouch=false;
              return;
            }
            // Downward flick closes only at 1×, so it never fights with image panning.
            if(viewState.scale<=1.01 && !wasMoved && false){
              // reserved
            } else if(!viewState.multiTouch && viewState.scale<=1.01 && vertical>100 && vertical>Math.abs(x-viewState.touchStartX)*1.3 && duration<650){
              const closeButton=viewer.querySelector('.sp-scene-image-viewer-close');
              closeButton?.click();
              return;
            }

            // Touch double-tap: zoom around the tapped point; second double-tap resets.
            if(!wasMoved && duration<320){
              const dt=now-viewState.lastTapTime;
              const near=Math.hypot(x-viewState.lastTapX,y-viewState.lastTapY)<42;
              if(dt<340 && near && (event.target===img||event.target.closest?.('.sp-scene-image-viewer-img'))){
                event.preventDefault();clearTimeout(frame._viewPointTapTimer);frame._viewPointSuppressClickUntil=now+480;
                frame._unlockViewPointCanvas?.();
                if(viewState.scale>1.01) resetView({animate:true});
                else zoomAt(x,y,2.5,{animate:true});
                viewState.lastTapTime=0;
                return;
              }
              viewState.lastTapTime=now;
              viewState.lastTapX=x;
              viewState.lastTapY=y;
              if(frame.classList.contains('is-view-rec-playing')){
                clearTimeout(frame._viewPointTapTimer);frame._viewPointSuppressClickUntil=now+420;
                frame._viewPointTapTimer=setTimeout(()=>{if(!viewer.hidden)frame._viewPointAdvanceTouch?.();},360);
              }
            }

            if(viewState.scale<=1.01 && !frame.classList.contains('is-view-rec-playing')) resetView();
            viewState.multiTouch=false;
          }else if(event.touches.length===1 && viewState.scale>1.01){
            viewState.dragging=true;
            viewState.lastX=event.touches[0].clientX;
            viewState.lastY=event.touches[0].clientY;
          }
        },{passive:false});

        // Desktop convenience: wheel to zoom, drag to pan while zoomed.
        frame.addEventListener('wheel',(event)=>{
          if(event.target.closest?.('.sp-scene-image-viewer-close')) return;
          frame._unlockViewPointCanvas?.();
          event.preventDefault();
          const next=viewState.scale * (event.deltaY<0 ? 1.12 : 0.89);
          zoomAt(event.clientX,event.clientY,next);
          if(viewState.scale<=1.01) resetView();
        },{passive:false});

        frame.addEventListener('pointerdown',(event)=>{
          // Do not capture/prevent the pointer that belongs to the × button.
          if(event.target.closest?.('.sp-scene-image-viewer-close')) return;
          if(event.pointerType==='touch' || viewState.scale<=1.01) return;
          frame._unlockViewPointCanvas?.();
          viewState.dragging=true;
          viewState.moved=false;
          viewState.lastX=event.clientX;
          viewState.lastY=event.clientY;
          frame.setPointerCapture?.(event.pointerId);
          event.preventDefault();
        });
        frame.addEventListener('pointermove',(event)=>{
          if(!viewState.dragging || event.pointerType==='touch' || viewState.scale<=1.01) return;
          const dx=event.clientX-viewState.lastX;
          const dy=event.clientY-viewState.lastY;
          if(Math.hypot(dx,dy)>1)viewState.moved=true;
          viewState.x += dx;
          viewState.y += dy;
          viewState.lastX=event.clientX;
          viewState.lastY=event.clientY;
          applyView();
          event.preventDefault();
        });
        const endPointer=(event)=>{
          if(event.pointerType!=='touch') viewState.dragging=false;
        };
        frame.addEventListener('pointerup',endPointer);
        frame.addEventListener('pointercancel',endPointer);

        // V109 — listen on the fullscreen gesture canvas, not only the transformed image.
        // After the first desktop zoom the image can move under the pointer; keeping dblclick
        // on IMG made the second double-click unreliable. The frame is stable.
        frame.addEventListener('dblclick',(event)=>{
          if(event.target.closest?.('.sp-scene-image-viewer-close')) return;
          frame._unlockViewPointCanvas?.();
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation?.();
          if(viewState.scale>1.01) resetView({animate:true});
          else zoomAt(event.clientX,event.clientY,2.5,{animate:true});
        });

        // Tap empty black area to close at 1×. At zoom > 1 the same gesture is
        // reserved for panning, avoiding accidental dismissal.
        frame.addEventListener('click',(event)=>{
          if(frame._sceneImageMode==='viewPoint'||frame.classList.contains('is-view-rec-playing'))return;
          if(event.target===frame && viewState.scale<=1.01){
            event.preventDefault();
            event.stopPropagation();
            viewer.querySelector('.sp-scene-image-viewer-close')?.click();
          }
        });

        window.addEventListener('resize',()=>{
          // V98: iPhone changes the visual viewport when the fullscreen viewer opens.
          // The manual viewer reset must not overwrite authored VIEW REC transforms.
          if(!viewer.hidden && !frame.classList.contains('is-view-rec-playing')) applyView();
        });

        frame._sceneImageReset = () => {
          resetView();
          viewState.lastTapTime=0;viewState.lastTapX=0;viewState.lastTapY=0;
        };

        const pageControls = document.createElement('div');
        pageControls.className='sp-scene-image-viewer-pages';
        pageControls.hidden=true;
        const prevPage=document.createElement('button');prevPage.type='button';prevPage.className='sp-scene-image-viewer-page-prev';prevPage.setAttribute('aria-label','Previous page');prevPage.textContent='‹';
        const pageCount=document.createElement('span');pageCount.className='sp-scene-image-viewer-page-count';pageCount.setAttribute('aria-live','polite');
        const nextPage=document.createElement('button');nextPage.type='button';nextPage.className='sp-scene-image-viewer-page-next';nextPage.setAttribute('aria-label','Next page');nextPage.textContent='›';
        pageControls.append(prevPage,pageCount,nextPage);
        frame.append(img);
        viewer.append(shade,frame,close,pageControls);
        document.body.appendChild(viewer);

        // V110 — object continuity transition. The fullscreen viewer still owns all
        // V109 interaction logic; this only animates the boundary between the Scene
        // object and the viewer so the image feels picked up / put back.
        const sceneObjectRect = (sourceEl) => {
          const media = sourceEl?.querySelector?.('.sp-scene-image-media') || sourceEl?.closest?.('.sp-scene-image-media') || sourceEl;
          const sourceImg = media?.querySelector?.('img') || (media?.tagName === 'IMG' ? media : null);
          if (!sourceImg?.isConnected) return null;
          const r = sourceImg.getBoundingClientRect();
          if (!r.width || !r.height) return null;
          const raw = getComputedStyle(media || sourceImg).getPropertyValue('--sp-scene-image-rotation');
          const rotation = Number.parseFloat(raw) || 0;
          return {left:r.left,top:r.top,width:r.width,height:r.height,rotation,sourceImg};
        };
        const animateObjectBoundary = (from, to, {closing=false}={}) => {
          if (!from || !to || matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return Promise.resolve();
          const ghost = document.createElement('img');
          ghost.className='sp-scene-image-transition-ghost';
          ghost.src=img.currentSrc || img.src; ghost.alt='';
          document.body.appendChild(ghost);
          const key = r => ({left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`,transform:`rotate(${r.rotation||0}deg)`});
          const anim=ghost.animate([key(from),key(to)],{duration:360,easing:'cubic-bezier(.22,.74,.18,1)',fill:'forwards'});
          return anim.finished.catch(()=>{}).then(()=>ghost.remove());
        };
        viewer._sceneImageSourceEl = null;
        viewer._sceneImageOpening = false;
        viewer._sceneImageClosing = false;

        const shut = async (event) => {
          clearTimeout(frame._viewPointTapTimer);
          frame._viewPointSuppressClickUntil=0;
          frame?._viewRecCancel?.();
          viewer._sceneOutgoingPage?.remove?.();viewer._sceneOutgoingPage=null;
          event?.preventDefault?.();
          event?.stopPropagation?.();
          if (viewer._sceneImageClosing) return;
          viewer._sceneImageClosing = true;
          const source = sceneObjectRect(viewer._sceneImageCloseTargetEl || viewer._sceneImageSourceEl);
          const current = img.getBoundingClientRect();
          const from = current.width ? {left:current.left,top:current.top,width:current.width,height:current.height,rotation:0} : null;
          if (from) {
            viewer.classList.add('is-object-transitioning','is-object-closing');
            img.style.visibility='hidden';
            // Comic-start VIEW POINT intentionally opens without a pickup animation,
            // but still returns to its Scene object. If no object exists, ease the
            // image away so closing never feels like a hard cut.
            const destination=source||{left:from.left+from.width*.04,top:from.top+from.height*.04,width:from.width*.92,height:from.height*.92,rotation:0};
            await animateObjectBoundary(from,destination,{closing:true});
          }
          viewer.hidden = true;
          viewer.classList.remove('is-object-transitioning','is-object-closing');
          img.style.visibility='';
          viewer._sceneImageClosing = false;
          document.documentElement.classList.remove('sp-scene-image-open');
        };
        close.addEventListener('click',shut);
        document.addEventListener('keydown',(event)=>{
          if(viewer.hidden)return;
          if(event.key==='Escape'){shut(event);return;}
          if((event.key!=='ArrowLeft'&&event.key!=='ArrowRight')||frame._sceneImageMode==='viewPoint'||frame.classList.contains('is-view-rec-playing')||(viewer._scenePages||[]).length<2||event.target?.closest?.('input,textarea,select,[contenteditable="true"]'))return;
          event.preventDefault();event.stopPropagation();
          const target=Math.max(0,Math.min(viewer._scenePages.length-1,(viewer._scenePageIndex||0)+(event.key==='ArrowRight'?1:-1)));
          if(target!==(viewer._scenePageIndex||0)){viewer._sceneShowPage?.(target);viewer._sceneOnPageChange?.(target);}
        });
      }

      const img = viewer.querySelector('.sp-scene-image-viewer-img');
      const frame = viewer.querySelector('.sp-scene-image-viewer-frame');
      if (frame) frame._sceneImageMode = options?.mode === 'viewPoint' ? 'viewPoint' : 'fullscreen';
      if(options?.mode==='viewPoint')img.style.visibility=options?.viewPointStartHidden?'hidden':'';
      if(options?.mode!=='viewPoint')frame?._viewRecCancel?.();
      frame?._sceneImageReset?.();
      viewer._sceneImageSourceEl = options?.sourceEl || null;
      viewer._sceneImageCloseTargetEl = options?.closeTargetEl || options?.sourceEl || null;
      const openingSource = (()=>{
        const el=viewer._sceneImageSourceEl;
        const media=el?.querySelector?.('.sp-scene-image-media')||el?.closest?.('.sp-scene-image-media')||el;
        const si=media?.querySelector?.('img')||(media?.tagName==='IMG'?media:null);
        if(!si?.isConnected)return null; const r=si.getBoundingClientRect(); if(!r.width||!r.height)return null;
        const rotation=Number.parseFloat(getComputedStyle(media||si).getPropertyValue('--sp-scene-image-rotation'))||0;
        return {left:r.left,top:r.top,width:r.width,height:r.height,rotation};
      })();
      const pages=(Array.isArray(options?.pages)?options.pages:[]).filter(page=>page&&typeof page.src==='string'&&page.src);
      let pageIndex=Math.max(0,Math.min(pages.length-1,Number(options?.pageIndex)||0));
      viewer._scenePages=pages;viewer._scenePageDirection=options?.direction==='rtl'?'rtl':'ltr';viewer._scenePageIndex=pageIndex;
      viewer._sceneOnPageChange=options?.onPageChange;
      const pageControls=viewer.querySelector('.sp-scene-image-viewer-pages');
      const oldRestart=pageControls?.querySelector('.sp-image-reading-restart');if(oldRestart)oldRestart.hidden=!options?.readingResumeKey;
      let pageLoadToken=0;
      const showPage=(index)=>{
        if(!pages.length)return;
        const previousIndex=pageIndex;
        pageIndex=Math.max(0,Math.min(pages.length-1,index));
        viewer._scenePageIndex=pageIndex;
        if(pageIndex!==previousIndex){clearTimeout(frame._viewPointTapTimer);frame._viewPointSuppressClickUntil=performance.now()+420;}
        const page=pages[pageIndex];
        const nextSrc=page.src;
        const changed=img.getAttribute('src')!==nextSrc;
        const animateTurn=options?.mode!=='viewPoint'&&changed&&!viewer.hidden&&(previousIndex!==pageIndex||options?.animatePageEntry===true);
        const direction=(options?.direction==='rtl'?-1:1)*(pageIndex>=previousIndex?1:-1);
        img.alt=page.alt??alt??'';
        pageControls.hidden=pages.length<2;
        pageControls.querySelector('.sp-scene-image-viewer-page-count').textContent=`${pageIndex+1} / ${pages.length}`;
        pageControls.querySelector('.sp-scene-image-viewer-page-prev').disabled=pageIndex===0;
        pageControls.querySelector('.sp-scene-image-viewer-page-next').disabled=pageIndex===pages.length-1;
        frame?._sceneImageReset?.();
        if(changed){
          const token=++pageLoadToken;
          viewer._sceneOutgoingPage?.remove?.();viewer._sceneOutgoingPage=null;
          const outgoingShift=Number.parseFloat(img.style.translate)||0;
          let outgoing=null;
          if(animateTurn&&img.complete&&img.naturalWidth>0){
            outgoing=img.cloneNode(false);outgoing.classList.add('sp-scene-image-page-outgoing');
            outgoing.src=img.currentSrc||img.src;outgoing.alt='';outgoing.setAttribute('aria-hidden','true');
            outgoing.style.position='absolute';outgoing.style.left='50%';outgoing.style.top='50%';outgoing.style.margin='0';
            outgoing.style.width=`${Math.max(1,img.clientWidth)}px`;outgoing.style.height=`${Math.max(1,img.clientHeight)}px`;
            outgoing.style.setProperty('max-width','none','important');outgoing.style.setProperty('max-height','none','important');
            outgoing.style.transform=`translate(-50%,-50%) ${img.style.transform||'translate3d(0,0,0) scale(1)'}`;outgoing.style.zIndex='1';outgoing.style.pointerEvents='none';
            frame.appendChild(outgoing);viewer._sceneOutgoingPage=outgoing;
          }
          const finishLoad=()=>{
            if(token!==pageLoadToken)return;
            frame?._fitSceneImageFrame?.();frame?._sceneImageReset?.();
            if(animateTurn&&typeof img.animate==='function'){
              const incomingOffset=Number.isFinite(viewer._scenePageIncomingOffset)?viewer._scenePageIncomingOffset:direction*34;viewer._scenePageIncomingOffset=null;
              img.animate([{opacity:.58,translate:`${incomingOffset}px 0`},{opacity:1,translate:'0 0'}],{duration:270,easing:'cubic-bezier(.22,.74,.18,1)'});
              if(outgoing){const animation=outgoing.animate([{opacity:1,translate:`${outgoingShift}px 0`},{opacity:0,translate:`${outgoingShift-direction*34}px 0`}],{duration:270,easing:'cubic-bezier(.22,.74,.18,1)'});animation.finished.catch(()=>{}).then(()=>{outgoing.remove();if(viewer._sceneOutgoingPage===outgoing)viewer._sceneOutgoingPage=null;});}
            }else outgoing?.remove();
          };
          img.addEventListener('load',finishLoad,{once:true});
          img.addEventListener('error',()=>{if(token===pageLoadToken){outgoing?.remove();if(viewer._sceneOutgoingPage===outgoing)viewer._sceneOutgoingPage=null;}},{once:true});
          img.src=nextSrc;
        }else frame?._fitSceneImageFrame?.();
      };
      viewer._sceneShowPage=showPage;
      const prevButton=pageControls?.querySelector('.sp-scene-image-viewer-page-prev');
      const nextButton=pageControls?.querySelector('.sp-scene-image-viewer-page-next');
      if(pageControls)pageControls.hidden=pages.length<2;
      if(prevButton)prevButton.onclick=(event)=>{event.preventDefault();event.stopPropagation();if(frame._sceneImageMode==='viewPoint'&&options?.onPageChange)options.onPageChange(Math.max(0,pageIndex-1));else{showPage(pageIndex-1);options?.onPageChange?.(pageIndex);}};
      if(nextButton)nextButton.onclick=(event)=>{event.preventDefault();event.stopPropagation();if(frame._sceneImageMode==='viewPoint'&&options?.onPageChange)options.onPageChange(Math.min(pages.length-1,pageIndex+1));else{showPage(pageIndex+1);options?.onPageChange?.(pageIndex);}};
      if(pages.length)showPage(pageIndex);else img.src = src;
        const syncBoundedFrame=()=>{frame?._fitSceneImageFrame?.();frame?._sceneImageReset?.();};
        if(img.complete&&img.naturalWidth>0)requestAnimationFrame(syncBoundedFrame);
        else img.addEventListener('load',()=>requestAnimationFrame(syncBoundedFrame),{once:true});
        if('ResizeObserver' in window){
          const ro=new ResizeObserver(()=>{if(!viewer.hidden&&img.naturalWidth>0)frame?._fitSceneImageFrame?.();});
          ro.observe(viewer);viewer._imageBoundedRO?.disconnect?.();viewer._imageBoundedRO=ro;
        }
      if(!pages.length)img.alt = alt || '';
      viewer.hidden = false;
      document.documentElement.classList.add('sp-scene-image-open');
      if (openingSource) {
        viewer.classList.add('is-object-transitioning','is-object-opening');
        img.style.visibility='hidden';
        const runOpening=()=>requestAnimationFrame(()=>requestAnimationFrame(async()=>{
          frame?._fitSceneImageFrame?.();
          const r=img.getBoundingClientRect();
          const target=r.width?{left:r.left,top:r.top,width:r.width,height:r.height,rotation:0}:null;
          if(target){
            const ghost=document.createElement('img'); ghost.className='sp-scene-image-transition-ghost'; ghost.src=img.currentSrc||img.src; ghost.alt=''; document.body.appendChild(ghost);
            const key=x=>({left:`${x.left}px`,top:`${x.top}px`,width:`${x.width}px`,height:`${x.height}px`,transform:`rotate(${x.rotation||0}deg)`});
            const a=ghost.animate([key(openingSource),key(target)],{duration:360,easing:'cubic-bezier(.22,.74,.18,1)',fill:'forwards'});
            await a.finished.catch(()=>{}); ghost.remove();
          }
          img.style.visibility=''; viewer.classList.remove('is-object-transitioning','is-object-opening');
        }));
        if(img.complete&&img.naturalWidth>0)runOpening(); else img.addEventListener('load',runOpening,{once:true});
      }
      // V116 — VIEW POINT must not leave keyboard focus on the × button.
      // Otherwise Enter is also the button's native activation key and can close
      // the viewer independently of VIEW POINT navigation.
      const focusClose = viewer.querySelector('.sp-scene-image-viewer-close');
      if (options?.mode === 'viewPoint' && frame) {
        frame.tabIndex = -1;
        frame.focus({preventScroll:true});
      } else {
        focusClose?.focus({preventScroll:true});
      }
    }

    // Phase 6 / V99 — tap-driven VIEW POINT playback.
    // The author chooses WHERE to look; the reader chooses WHEN to advance.
    _openSceneImageViewRec(image, sourceEl=null) {
      // Hold the current authored camera while the next sheet loads.
      const oldViewer=document.querySelector('.sp-scene-image-viewer');
      const oldFrame=oldViewer?.querySelector('.sp-scene-image-viewer-frame');
      const oldImg=oldViewer?.querySelector('.sp-scene-image-viewer-img');
      const previousPage=Number(oldViewer?._scenePageIndex)||0;
      let pageGhost=null;
      oldViewer?._viewPointPageGhost?.remove?.();
      if(oldViewer&&!oldViewer.hidden&&oldImg?.naturalWidth&&oldImg.getAttribute('src')!==image?.src){
        const box=oldFrame.getBoundingClientRect();
        pageGhost=document.createElement('div');pageGhost.className='sp-viewpoint-page-handoff';
        Object.assign(pageGhost.style,{position:'fixed',left:`${box.left}px`,top:`${box.top}px`,width:`${box.width}px`,height:`${box.height}px`,overflow:'hidden',pointerEvents:'none',zIndex:'100002',background:getComputedStyle(oldViewer).backgroundColor});
        const old=oldImg.cloneNode(false);
        Object.assign(old.style,{position:'absolute',left:'50%',top:'50%',width:`${oldImg.clientWidth}px`,height:`${oldImg.clientHeight}px`,margin:'0',maxWidth:'none',maxHeight:'none',visibility:'visible',transform:`translate(-50%,-50%) ${getComputedStyle(oldImg).transform}`,translate:'0 0'});
        pageGhost.append(old);document.body.append(pageGhost);oldViewer._viewPointPageGhost=pageGhost;
      }
      const handoffGhost=pageGhost;
      const pointSet=image?.viewPoints||image?.viewRec||null;
      const rawPoints = Array.isArray(pointSet?.points) ? pointSet.points : [];
      if (!image?.src || rawPoints.length < 1) {
        if (image?.src) this._openSceneImage(image.src, image.alt || '', {sourceEl});
        return;
      }

      const fallbackPageChange=(pageIndex)=>{
        const pages=Array.isArray(image.pages)?image.pages:[],page=pages[pageIndex];if(!page?.src)return;
        const pagePoints=page.viewPoints||page.viewRec||(pageIndex===0?(image.viewPoints||image.viewRec):null);
        if((pagePoints?.points||[]).length)this._openSceneImageViewRec({...image,...page,src:page.src,alt:page.alt??image.alt??'',viewPoints:pagePoints,pageIndex,resumePoint:0,onPageChange:fallbackPageChange,animatePageEntry:false},null);
        else this._openSceneImage(page.src,page.alt??image.alt??'',{pages,pageIndex,onPageChange:fallbackPageChange,direction:image.pageDirection||'ltr'});
      };
      const onPageChange=typeof image.onPageChange==='function'?image.onPageChange:fallbackPageChange;
      const startAtAuthoredPoint=image.startAtAuthoredPoint===true||(Number(image.pageIndex)||0)>0||Number(image.resumePoint)>0||!!pageGhost;
      this._openSceneImage(image.src, image.alt || '', {mode:'viewPoint', sourceEl,closeTargetEl:image.closeTargetEl||sourceEl,pages:image.pages,pageIndex:image.pageIndex,onPageChange,animatePageEntry:false,viewPointStartHidden:startAtAuthoredPoint,readingResumeKey:image.readingResumeKey,direction:image.pageDirection||'ltr'});
      const viewer = document.querySelector('.sp-scene-image-viewer');
      const frame = viewer?.querySelector('.sp-scene-image-viewer-frame');
      const img = viewer?.querySelector('.sp-scene-image-viewer-img');
      if (!viewer || !frame || !img) return;
      if (frame._viewRecCancel) frame._viewRecCancel();

      const sourceSpace=pointSet?.coordinateSpace==='source';
      const points = rawPoints.map(p=>{
        if(sourceSpace){
          if(p?.type==='fit')return{type:'fit'};
          if(p?.rect){
            const r=p.rect;return{type:'rect',x:Math.max(0,Math.min(.99,Number(r.x)||0)),y:Math.max(0,Math.min(.99,Number(r.y)||0)),width:Math.max(.01,Math.min(1,Number(r.width)||1)),height:Math.max(.01,Math.min(1,Number(r.height)||1)),fit:p.fit==='contain'?'contain':undefined};
          }
          return{type:'focus',cx:Number.isFinite(Number(p?.cx))?Number(p.cx):.5,cy:Number.isFinite(Number(p?.cy))?Number(p.cy):.5,width:Math.max(.01,Math.min(1,Number(p?.width)||1)),height:Math.max(.01,Math.min(1,Number(p?.height)||1)),occupancy:Number.isFinite(Number(p?.occupancy))?Math.max(1,Math.min(8,Number(p.occupancy))):null};
        }
        // V99 compatibility: old device-relative point.
        return{type:'legacy',cx:Number.isFinite(Number(p?.cx))?Number(p.cx):.5,cy:Number.isFinite(Number(p?.cy))?Number(p.cy):.5,scale:Math.max(1,Math.min(5,Number(p?.scale)||1))};
      }).map((point,i)=>({...point,transitionMs:Number.isFinite(Number(rawPoints[i]?.transitionMs))?Math.max(100,Math.min(30000,Number(rawPoints[i].transitionMs))):420,transitionCurve:['linear','ease-in','ease-in-out'].includes(rawPoints[i]?.transitionCurve)?rawPoints[i].transitionCurve:'ease-out'}));
      // V114 — keep the opening/first-point handoff separate from normal advancement.
      // V112 assigned index=0 before point 1 had actually settled. That allowed the
      // opening Enter/click to be interpreted as an advance/close. `initializing`
      // blocks progression until point 1 is visibly in place.
      let index=-1, raf=0, cancelled=false, moving=false, initializing=true;

      const coords=(gaze)=>{
        const bw=Math.max(1,img.clientWidth),bh=Math.max(1,img.clientHeight);
        if(gaze.type==='fit')return{x:0,y:0,scale:1};
        let scale=gaze.scale||1;
        if(gaze.type==='rect'){
          // V102 — source-rectangle playback. A focus view may never expose
          // outside-image black space: zoom enough to cover this viewer, then
          // center the authored source rectangle and clamp to the source edges.
          const rw=Math.max(.01,gaze.width),rh=Math.max(.01,gaze.height);
          // V107 — authored VIEW POINT stays in the bounded image viewport.
          // Resolve the recorded source rectangle against that viewport exactly as V104 did.
          // The V105 source-only scale (1/rw, 1/rh) over-amplified horizontal travel on
          // portrait manga, especially on wide desktop screens.
          let panW=bw,panH=bh;
          let rectScale;
          if(gaze.fit==='contain'){
            // Use the image's actual object-fit:contain footprint. This lets a wide
            // panel fill the viewport as much as possible while staying entirely visible.
            const fit=Math.min(frame.clientWidth/Math.max(1,img.naturalWidth||bw),frame.clientHeight/Math.max(1,img.naturalHeight||bh));
            panW=Math.max(1,(img.naturalWidth||bw)*fit);panH=Math.max(1,(img.naturalHeight||bh)*fit);
            rectScale=Math.min(frame.clientWidth/(panW*rw),frame.clientHeight/(panH*rh));
          }else{
            rectScale=Math.max(1,Math.max(frame.clientWidth/(bw*rw),frame.clientHeight/(bh*rh)));
          }
          scale=Math.max(.05,Math.min(12,rectScale));
          const cx=Math.max(0,Math.min(1,gaze.x+rw/2)),cy=Math.max(0,Math.min(1,gaze.y+rh/2));
          const rawX=(.5-cx)*panW*scale,rawY=(.5-cy)*panH*scale;
          const maxX=Math.max(0,(panW*scale-frame.clientWidth)/2),maxY=Math.max(0,(panH*scale-frame.clientHeight)/2);
          return{x:Math.max(-maxX,Math.min(maxX,rawX)),y:Math.max(-maxY,Math.min(maxY,rawY)),scale};
        }
        if(gaze.type==='focus'){
          // Resolve the authored source-image region against THIS viewer.
          // The same point therefore becomes a stronger zoom on a wide PC and
          // a gentler zoom on a narrow phone when needed to show the same region.
          const targetW=Math.max(1,bw*gaze.width),targetH=Math.max(1,bh*gaze.height);
          const regionScale=Math.max(1,Math.min(8,Math.min(frame.clientWidth/targetW,frame.clientHeight/targetH)));
          // V101 — preserve the authored visual occupancy as well as the source region.
          // A huge desktop viewport must not flatten several viewpoints into the same row view.
          // `occupancy` is the author's zoom relative to FIT, so it is device-independent.
          scale=Math.max(regionScale, gaze.occupancy||1);
        }
        const cx=Number.isFinite(gaze.cx)?gaze.cx:.5,cy=Number.isFinite(gaze.cy)?gaze.cy:.5;
        const rawX=(.5-cx)*bw*scale,rawY=(.5-cy)*bh*scale;
        const maxX=Math.max(0,(bw*scale-frame.clientWidth)/2),maxY=Math.max(0,(bh*scale-frame.clientHeight)/2);
        return{x:Math.max(-maxX,Math.min(maxX,rawX)),y:Math.max(-maxY,Math.min(maxY,rawY)),scale};
      };
      const rememberPoint=()=>{if(image.readingResumeKey&&index>=0){try{localStorage.setItem(image.readingResumeKey,JSON.stringify({page:Number(image.pageIndex)||0,point:index}));}catch(_){}}};
      const finishPageHandoff=()=>{
        if(!pageGhost)return;
        const ghost=pageGhost;pageGhost=null;
        const sign=(image.pageDirection==='rtl'?-1:1)*((Number(image.pageIndex)||0)>=previousPage?1:-1);
        const width=Math.max(1,frame.clientWidth),duration=360;
        initializing=true;
        if(typeof img.animate==='function'){
          const incoming=img.animate([{translate:`${sign*width}px 0`},{translate:'0 0'}],{duration,easing:'ease-in-out'});
          ghost.animate([{translate:'0 0'},{translate:`${-sign*width}px 0`}],{duration,easing:'ease-in-out'});
          incoming.finished.catch(()=>{}).then(()=>{ghost.remove();if(viewer._viewPointPageGhost===ghost)viewer._viewPointPageGhost=null;if(!cancelled)initializing=false;});
        }else{ghost.remove();initializing=false;}
      };
      let current={x:0,y:0,scale:1};
      const apply=(v)=>{current=v;img.style.transform=`translate3d(${v.x}px, ${v.y}px, 0) scale(${v.scale})`;frame.classList.toggle('is-zoomed',v.scale>1.01);};
      const moveTo=(gaze,duration=gaze.transitionMs??420)=>{
        if(raf)cancelAnimationFrame(raf);moving=true;
        const from={...current},to=coords(gaze),started=performance.now(),ease=t=>gaze.transitionCurve==='linear'?t:gaze.transitionCurve==='ease-in'?t*t*t:gaze.transitionCurve==='ease-in-out'?(t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2):1-Math.pow(1-t,3);
        const tick=now=>{if(cancelled||viewer.hidden)return;const q=Math.max(0,Math.min(1,(now-started)/duration)),e=ease(q);apply({x:from.x+(to.x-from.x)*e,y:from.y+(to.y-from.y)*e,scale:from.scale+(to.scale-from.scale)*e});if(q<1)raf=requestAnimationFrame(tick);else{raf=0;moving=false;rememberPoint();}};raf=requestAnimationFrame(tick);
      };
      let onViewPointKey=null,onViewPointClick=null;
      const cancel=()=>{cancelled=true;handoffGhost?.remove();pageGhost?.remove();pageGhost=null;clearTimeout(frame._viewPointTapTimer);if(raf)cancelAnimationFrame(raf);raf=0;moving=false;frame._viewRecCancel=null;frame._viewPointAdvanceTouch=null;frame._onViewPointManualControl=null;frame.classList.remove('is-view-rec-playing');if(onViewPointClick)frame.removeEventListener('click',onViewPointClick,true);if(onViewPointKey)document.removeEventListener('keydown',onViewPointKey,true);};
      // Manual pinch / wheel / double-click hands the viewer to the reader completely.
      // Do not resume VIEW POINT on the synthetic click that follows a drag.
      frame._onViewPointManualControl=()=>cancel();
      const advance=(event)=>{
        const eventTarget=event?.target;
        if(cancelled||viewer.hidden||frame._sceneImageMode==='viewPointFree'||eventTarget?.closest?.('.sp-scene-image-viewer-close'))return;
        event?.preventDefault?.();event?.stopPropagation?.();event?.stopImmediatePropagation?.();
        // Do not let the key/click that opened VIEW POINT also advance or close it.
        if(initializing||moving)return;
        if(index<points.length-1){
          frame._sceneImageMode='viewPoint';
          // V109 — do not refit/rewrite the viewport between authored points.
          // Re-fitting here can force a layout/paint between two transforms and show up
          // as a one-frame flash. Opening + actual resize already perform the fit.
          index++;moveTo(points[index]);
        }
        // V116 — after the final authored point, the NEXT deliberate Enter/tap
        // closes the viewer. This is intentional VIEW POINT completion, not native
        // activation of the × button (focus is kept on the viewer frame above).
        else{
          const pages=Array.isArray(image.pages)?image.pages:[];
          const currentPage=Math.max(0,Number(image.pageIndex)||0);
          const nextIndex=currentPage+1;
          const nextPage=pages[nextIndex];
          const nextPoints=nextPage?.viewPoints||nextPage?.viewRec||null;
          if(nextPage?.src&&(nextPoints?.points||[]).length){
            const nextImage={...image,src:nextPage.src,alt:nextPage.alt??image.alt??'',viewPoints:nextPoints,pageIndex:nextIndex,resumePoint:0,animatePageEntry:true};
            cancel();
            this._openSceneImageViewRec(nextImage,null);
            return;
          }
          if(image.readingResumeKey&&currentPage>=pages.length-1){try{localStorage.removeItem(image.readingResumeKey);}catch(_){}}
          const closeButton=viewer.querySelector('.sp-scene-image-viewer-close');
          cancel();
          closeButton?.click();
          return;
        }
      };
      frame._viewRecCancel=cancel;frame._viewPointAdvanceTouch=()=>{if(moving){frame._viewPointTapTimer=setTimeout(()=>frame._viewPointAdvanceTouch?.(),60);return;}advance(null);};frame.classList.add('is-view-rec-playing');onViewPointClick=(event)=>{if(performance.now()<frame._viewPointSuppressClickUntil){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation?.();return;}advance(event);};frame.addEventListener('click',onViewPointClick,true);
      // V111 — desktop keyboard parity: Enter advances VIEW POINT exactly like a tap.
      // Once the reader takes manual zoom/pan control, VIEW POINT is cancelled, so Enter
      // intentionally stops advancing as well.
      onViewPointKey=(event)=>{
        if(event.key!=='Enter'||event.repeat||cancelled||viewer.hidden||frame._sceneImageMode==='viewPointFree')return;
        advance(event);
      };
      document.addEventListener('keydown',onViewPointKey,true);

      const beginWhenReady=(attempt=0)=>{
        if(cancelled||viewer.hidden)return;
        const ready=img.naturalWidth>0&&img.clientWidth>2&&img.clientHeight>2&&frame.clientWidth>2&&frame.clientHeight>2;
        if(!ready&&attempt<24){setTimeout(()=>beginWhenReady(attempt+1),16);return;}
        requestAnimationFrame(()=>requestAnimationFrame(()=>{
          if(cancelled||viewer.hidden)return;
          frame?._fitSceneImageFrame?.();
          apply({x:0,y:0,scale:1});
          // V112 — opening VIEW POINT is itself the first step. The reader should
          // not need an extra fullscreen click before keyboard/tap progression begins.
          // Let the V110 pickup transition finish, then move straight to point 1.
          if(index<0&&points.length){
            if(startAtAuthoredPoint){index=0;apply(coords(points[0]));initializing=false;img.style.visibility='';return;}
            // Wait for the V110 pickup animation, then establish point 1 as a real
            // settled state. Only after that may Enter/tap advance to point 2.
            setTimeout(()=>{
              if(cancelled||viewer.hidden)return;
              index=0;
              moveTo(points[0]);
              const release=()=>{
                if(cancelled||viewer.hidden)return;
                if(moving){setTimeout(release,24);return;}
                initializing=false;
              };
              setTimeout(release,24);
            },380);
          }
        }));
      };
      if(img.complete&&img.naturalWidth>0)beginWhenReady();else img.addEventListener('load',()=>beginWhenReady(),{once:true});
    }

    _appendSceneImage(container, scene, presentation, { history=false } = {}) {
      const image = presentation?.image;
      const pages=Array.isArray(image?.pages)?image.pages.filter(page=>page&&typeof page.src==='string'&&page.src):[];
      const firstImage=pages[0]||image;
      const displayImage=image?.cover?.src?image.cover:firstImage;
      if (!firstImage?.src || !container) return;

      const wrap = document.createElement(history ? 'span' : 'div');
      wrap.className = history ? 'sp-history-scene-image' : 'sp-scene-image';
      wrap.dataset.showPageCount=image.showPageCount===false?'false':'true';
      if(pages.length>1||image?.cover?.src){wrap.dataset.pageCount=String(Math.max(1,pages.length));wrap.classList.add('has-page-stack');}
      wrap.dataset.imageRounded=image.rounded===false?'false':'true';
      wrap.dataset.imageSize = ['small','large','custom'].includes(image.size)
        ? image.size
        : ((presentation?.view==='chat') ? 'small' : 'large');
      const customImageWidth=Math.max(40,Math.min(2000,Number(image.customWidth)||320));
      wrap.style.setProperty('--sp-scene-image-custom-width',`${customImageWidth}px`);

      let imageAlign=image.align||((presentation?.view==='chat')?'speaker':'center');
      if(imageAlign==='speaker'){
        const speakerSide=(presentation?.text?.align==='right')?'right':'left';
        imageAlign=speakerSide;
      }
      wrap.dataset.imageAlign=['left','center','right'].includes(imageAlign)?imageAlign:'center';

      const media = document.createElement(history ? 'span' : 'div');
      media.className = history ? 'sp-history-scene-image-media' : 'sp-scene-image-media';
      // V125 — keep public Player Scene-image object styling in sync with Studio.
      // Rotation is intentionally clamped to the same authoring range used by Studio.
      const rotation = Math.max(-20, Math.min(20, Number(image.rotation) || 0));
      media.style.setProperty('--sp-scene-image-rotation', `${rotation}deg`);
      if (image.shadow === true) media.classList.add('has-object-shadow');

      const img = document.createElement('img');
      img.alt = displayImage.alt ?? firstImage.alt ?? image.alt ?? '';
      img.loading = history ? 'lazy' : 'eager';
      img.decoding = 'async';

      // On the first visit an uncached image has no intrinsic height when the
      // Scene stack is initially measured. The Player therefore centers the
      // text-only height, then the image expands downward after loading.
      // Re-measure the current stack as soon as the foreground image becomes
      // measurable. Cached/revisited Scenes already have the correct geometry.
      const relayoutAfterImageLoad = () => {
        if (history) return;
        const activeNode = wrap.closest('.sp-scene');
        if (!activeNode || !activeNode.isConnected || !activeNode.classList.contains('is-active')) return;

        const run = () => {
          const activeScene = this.document?.scenes?.[this.index];
          if (!activeScene || activeScene.id !== scene.id) return;
          const display = this._hasCredits(activeScene.presentation) ? 'solo' : activeScene.presentation?.display || 'stack';
          const visible = this._visibleScenes(display);
          const nodeMap = new Map(
            [...this.els.scenes.querySelectorAll('.sp-scene')]
              .filter(node => !node.classList.contains('sp-layout-leaving'))
              .map(node => [node.dataset.sceneId, node])
          );
          const nodes = visible.map(entry => nodeMap.get(entry.scene.id)).filter(Boolean);
          if (nodes.length === visible.length) {
            if(display==='overlay')this._positionOverlayNodes(nodes,visible);
            else this._positionSceneNodes(nodes,visible,0);
          }
        };

        // Give Safari one painted frame to apply the decoded image dimensions.
        requestAnimationFrame(() => requestAnimationFrame(run));
      };

      img.addEventListener('load', relayoutAfterImageLoad, {once:true});

      // History drum centers are cached for scroll performance. Foreground
      // images can change a history item's height after that cache is built,
      // which makes the visual "focus" point drift to the wrong Scene.
      // Invalidate/rebuild the drum geometry whenever a history image resolves.
      const refreshHistoryGeometryAfterImageLoad = () => {
        if (!history) return;
        this.historyMetrics = null;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (this._historyAutoCenter) this._centerHistoryOnCurrent();
            this._scheduleHistoryDepth();
          });
        });
      };
      img.addEventListener('load', refreshHistoryGeometryAfterImageLoad, {once:true});

      img.src = displayImage.src;
      if(pages.length>1 || image?.cover?.src){
        const backSheet=document.createElement('span');backSheet.className='scene-image-stack-sheet is-back';backSheet.setAttribute('aria-hidden','true');
        const middleSheet=document.createElement('span');middleSheet.className='scene-image-stack-sheet is-middle';middleSheet.setAttribute('aria-hidden','true');
        media.append(backSheet,middleSheet);
      }
      media.appendChild(img);

      const object = document.createElement(history ? 'span' : 'div');
      object.className = history ? 'sp-history-scene-image-object' : 'sp-scene-image-object';
      object.appendChild(media);
      let caption = null;
      const captionText=String(firstImage.alt||image.alt||'').trim();
      if (image.caption === true && captionText) {
        caption = document.createElement(history ? 'span' : 'div');
        caption.className = history ? 'sp-history-scene-image-caption' : 'sp-scene-image-caption';
        caption.textContent = captionText;
        object.appendChild(caption);
      }
      wrap.appendChild(object);

      // V89 — keep a horizontal caption clear of the lowest rotated image corner.
      // Rotation changes the visual bounding box without changing layout height,
      // so derive only the extra downward reach and add that to the normal gap.
      const updateCaptionClearance = () => {
        if (!caption) return;
        const w = media.offsetWidth || img.getBoundingClientRect().width || 0;
        const h = media.offsetHeight || img.getBoundingClientRect().height || 0;
        if (!w || !h) return;
        const rad = Math.abs(rotation) * Math.PI / 180;
        const rotatedHeight = Math.abs(w * Math.sin(rad)) + Math.abs(h * Math.cos(rad));
        const extraBelow = Math.max(0, (rotatedHeight - h) / 2);
        object.style.setProperty('--sp-scene-image-caption-clearance', `${extraBelow.toFixed(2)}px`);
      };
      img.addEventListener('load', updateCaptionClearance, {once:true});
      if (typeof ResizeObserver !== 'undefined' && caption) {
        const captionResizeObserver = new ResizeObserver(updateCaptionClearance);
        captionResizeObserver.observe(media);
      }
      requestAnimationFrame(updateCaptionClearance);

      // Data/blob/cached images can already be complete before the load event
      // is observed by this render pass.
      if (img.complete && img.naturalWidth > 0) {
        relayoutAfterImageLoad();
        refreshHistoryGeometryAfterImageLoad();
      }

      const hasViewPoints = pages.some(page => (page.viewPoints?.points || page.viewRec?.points || []).length) || (image.viewPoints?.points || image.viewRec?.points || []).length > 0;
      const imageTapAction = image.tapAction || (hasViewPoints ? 'viewRec' : pages.length > 1 ? 'fullscreen' : image.fullscreen === false ? 'none' : 'fullscreen');
      const firstViewPoints=firstImage.viewPoints||firstImage.viewRec||image.viewPoints||image.viewRec;
      const hasViewRec = imageTapAction === 'viewRec' && (firstViewPoints?.points||image.viewRec?.points)?.length > 0;
      let readingResumeKey=null;
      // Reading progress is separate from the .scene and disabled in Studio.
      if(!/\/studio(?:\/|$)/.test(location.pathname)&&this.options?.readingResume!==false){
        const identity=JSON.stringify([this.document?.id||this.document?.metadata?.workId||'',this.document?.title||'',this.document?.author||this.document?.metadata?.author||'',scene?.id||this.index||0,pages.length||1,(pages.length?pages:[image]).map(p=>[p._editorFileName||p.alt||'',p.viewPoints?.points||p.viewRec?.points||[]])]);
        let hash=2166136261;for(let i=0;i<identity.length;i++){hash^=identity.charCodeAt(i);hash=Math.imul(hash,16777619);}readingResumeKey=`ahako:image-reading:v1:${(hash>>>0).toString(16)}`;
      }
      const readProgress=()=>{if(!readingResumeKey)return null;try{const value=JSON.parse(localStorage.getItem(readingResumeKey));return value&&Number.isInteger(value.page)&&value.page>=0&&value.page<Math.max(1,pages.length)&&Number.isInteger(value.point)&&value.point>=0?value:null;}catch(_){return null;}};
      let pageRing=null;
      const openBundlePage=(pageIndex,{fromScene=false,forceFullscreen=false,startAtAuthoredPoint=false,resumePoint=0}={})=>{
        pageRing?.select(pageIndex);
        const page=pages[pageIndex]||firstImage;
        const sourceEl=fromScene?wrap:null;
        const pointSet=page.viewPoints||page.viewRec||(pageIndex===0?(image.viewPoints||image.viewRec):null);
        const pageImage={...image,src:page.src,alt:page.alt??image.alt??'',viewPoints:pointSet,pages,pageIndex,resumePoint,readingResumeKey,onPageChange:openBundlePage,startAtAuthoredPoint,closeTargetEl:sourceEl};
        if(!forceFullscreen&&imageTapAction==='viewRec'&&(pointSet?.points||[]).length)this._openSceneImageViewRec(pageImage,startAtAuthoredPoint?null:sourceEl);
        else this._openSceneImage(page.src,page.alt??image.alt??'',{sourceEl,pages:pages.length>1?pages:undefined,pageIndex,onPageChange:openBundlePage,direction:image.pageDirection||'ltr'});
        if(readingResumeKey){
          const viewer=document.querySelector('.sp-scene-image-viewer'),controls=viewer?.querySelector('.sp-scene-image-viewer-pages');
          if(controls){controls.hidden=false;if(!pages.length){controls.querySelector('.sp-scene-image-viewer-page-count').textContent='1 / 1';controls.querySelector('.sp-scene-image-viewer-page-prev').disabled=true;controls.querySelector('.sp-scene-image-viewer-page-next').disabled=true;}let restart=controls.querySelector('.sp-image-reading-restart');if(!restart){restart=document.createElement('button');restart.type='button';restart.className='sp-image-reading-restart';Object.assign(restart.style,{width:'auto',font:'600 12px/1 system-ui,sans-serif',whiteSpace:'nowrap',padding:'0 8px',borderRadius:'8px'});restart.textContent=this.options?.uiLanguage==='en'?'Start over':'最初から';controls.append(restart);}restart.hidden=false;restart.onclick=e=>{e.preventDefault();e.stopPropagation();try{localStorage.removeItem(readingResumeKey);}catch(_){}openBundlePage(0,{startAtAuthoredPoint:true});};}
          try{localStorage.setItem(readingResumeKey,JSON.stringify({page:pageIndex,point:resumePoint}));}catch(_){}
        }
      };
      const openReading=opts=>{const progress=readProgress();openBundlePage(progress?.page||0,{...opts,resumePoint:progress?.point||0,startAtAuthoredPoint:opts.startAtAuthoredPoint||!!progress});};
      if(!history && image.bundleLayout==='ring' && pages.length>1){
        pageRing=this._createScenePageRing(scene,image,pages,pageIndex=>openBundlePage(pageIndex,{startAtAuthoredPoint:true}),{canOpen:imageTapAction!=='none'});
        container.appendChild(pageRing.root);
        if(this._simultaneousHistoryBuilding || !container.classList.contains('is-active'))pageRing.finish();
        return;
      }
      // The cover's comic-start mode opens the image even when ordinary Scene
      // tapping was disabled. Preserve authored VIEW POINT behavior when selected.
      wrap._sceneImageOpenForReading=(event)=>{
        event?.preventDefault?.();
        event?.stopPropagation?.();
        openReading({fromScene:true,forceFullscreen:imageTapAction!=='viewRec',startAtAuthoredPoint:true});
      };
      if (imageTapAction === 'fullscreen' || imageTapAction === 'viewRec') {
        wrap.classList.add(hasViewRec ? 'is-view-rec' : 'is-zoomable');
        wrap.setAttribute('role','button');
        wrap.setAttribute('tabindex','0');
        wrap.setAttribute('aria-label', hasViewRec
          ? (image.alt ? `Play VIEW REC: ${image.alt}` : 'Play VIEW REC')
          : (image.alt ? `Open image: ${image.alt}` : 'Open image fullscreen'));
        const open = (event) => {
          event.preventDefault();
          event.stopPropagation();
          openReading({fromScene:true});
        };
        wrap._sceneImageOpen=open;
        wrap.addEventListener('click',open);
        wrap.addEventListener('keydown',(event)=>{
          if(event.key==='Enter' || event.key===' '){ open(event); }
        });
      }

      container.appendChild(wrap);
    }

    _handdrawnSeed(source) {
      let hash=2166136261;
      const value=String(source||'');
      for(let i=0;i<value.length;i++){
        hash^=value.charCodeAt(i);
        hash=Math.imul(hash,16777619);
      }
      return hash>>>0;
    }

    _handdrawnRandom(seed) {
      let state=seed>>>0;
      return ()=>{
        state=(Math.imul(state,1664525)+1013904223)>>>0;
        return state/4294967296;
      };
    }

    _handdrawnPath(width,height,seed,trace=0,shapeLevel=0,frameType='handdrawn-voice') {
      const random=this._handdrawnRandom((seed+Math.imul(trace+1,2654435761))>>>0);
      const inset=5.5+trace*.35;
      const rx=Math.max(8,(width-inset*2)/2);
      const ry=Math.max(8,(height-inset*2)/2);
      const cx=width/2+(random()-.5)*1.8;
      const cy=height/2+(random()-.5)*1.8;
      const count=32;
      const phase=random()*Math.PI*2;
      const points=[];
      for(let i=0;i<count;i++){
        const angle=(Math.PI*2*i/count)-Math.PI/2;
        const ca=Math.cos(angle),sa=Math.sin(angle);
        const n=frameType==='handdrawn-voice'?2.05+Math.max(0,Math.min(1,shapeLevel))*2.35:(['handdrawn-rounded','handdrawn-panel'].includes(frameType)?4.7:8.5);
        const baseX=Math.sign(ca)*Math.pow(Math.abs(ca),2/n)*rx;
        const baseY=Math.sign(sa)*Math.pow(Math.abs(sa),2/n)*ry;
        const harmonic=Math.sin(angle*3+phase)*.010+Math.sin(angle*5-phase*.7)*.006;
        const grain=(random()-.5)*.018;
        const wobble=1+harmonic+grain+(trace-1)*.0025;
        points.push({x:cx+baseX*wobble,y:cy+baseY*wobble});
      }
      let d=`M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
      for(let i=0;i<count;i++){
        const p0=points[(i-1+count)%count],p1=points[i],p2=points[(i+1)%count],p3=points[(i+2)%count];
        const c1x=p1.x+(p2.x-p0.x)/6;
        const c1y=p1.y+(p2.y-p0.y)/6;
        const c2x=p2.x-(p3.x-p1.x)/6;
        const c2y=p2.y-(p3.y-p1.y)/6;
        d+=` C ${c1x.toFixed(2)} ${c1y.toFixed(2)} ${c2x.toFixed(2)} ${c2y.toFixed(2)} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
      }
      return `${d} Z`;
    }

    _mountFullScreenFocusRays(frame,scene,presentation) {
      const ns='http://www.w3.org/2000/svg';
      const svg=document.createElementNS(ns,'svg');
      svg.classList.add('sp-fullscreen-focus-rays');
      svg.setAttribute('aria-hidden','true');
      svg.setAttribute('preserveAspectRatio','none');
      const text=frame.querySelector(':scope > .sp-text');
      const stage=this.els.stage;
      if(!stage||!text)return;
      const frameOptions=presentation?.frame||{};
      const darkTheme=this.host.dataset.theme==='dark'||(this.host.dataset.theme==='cinema'&&this.host.dataset.cinemaTone==='dark');
      const savedStroke=String(frameOptions.stroke||'').trim().toLowerCase();
      const defaultStroke=!savedStroke||['#171512','#000','#000000','black','#f5f2ff','#fff','#ffffff','white'].includes(savedStroke);
      svg.style.setProperty('--sp-frame-stroke',defaultStroke?(darkTheme?'#F5F2FF':'#171512'):frameOptions.stroke);
      const sceneElement=frame.closest('.sp-scene');
      const isActive=()=>{
        const active=this.currentScene;
        if(!sceneElement||!active)return false;
        if(active.id===scene.id&&sceneElement.classList.contains('is-active'))return true;
        if(active.presentation?.display!=='overlay')return false;
        return this._visibleScenes('overlay').some(entry=>entry.scene?.id===scene.id);
      };
      let lastKey='';
      const draw=()=>{
        if(!frame.isConnected||!stage.isConnected||!isActive())return;
        const sr=stage.getBoundingClientRect(),elementRect=text.getBoundingClientRect();
        let tr={left:elementRect.left,top:elementRect.top,right:elementRect.right,bottom:elementRect.bottom,width:elementRect.width,height:elementRect.height};
        let inkRects=[],weightedX=0,weightedY=0,totalWeight=0;
        try{
          const range=document.createRange(),walker=document.createTreeWalker(text,NodeFilter.SHOW_TEXT);
          const segmenter=typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
          let node;
          while((node=walker.nextNode())){
            const value=String(node.nodeValue||'');
            const segments=segmenter?[...segmenter.segment(value)].map(item=>({text:item.segment,index:item.index})):Array.from(value).map((part,index,list)=>({text:part,index:[...list].slice(0,index).join('').length}));
            for(const item of segments){
              if(!/\S/u.test(item.text))continue;
              range.setStart(node,item.index);range.setEnd(node,item.index+item.text.length);
              for(const rect of range.getClientRects()){
                if(rect.width<=0||rect.height<=0)continue;
                inkRects.push(rect);const weight=Math.max(1,rect.width*rect.height);
                weightedX+=(rect.left+rect.right)*.5*weight;weightedY+=(rect.top+rect.bottom)*.5*weight;totalWeight+=weight;
              }
            }
          }
          range.detach?.();
          if(!inkRects.length){const r=document.createRange();r.selectNodeContents(text);inkRects=[...r.getClientRects()].filter(x=>x.width>0&&x.height>0);r.detach?.();}
          if(inkRects.length){const left=Math.min(...inkRects.map(r=>r.left)),right=Math.max(...inkRects.map(r=>r.right)),top=Math.min(...inkRects.map(r=>r.top)),bottom=Math.max(...inkRects.map(r=>r.bottom));tr={left,right,top,bottom,width:right-left,height:bottom-top};}
        }catch(_){}
        const width=Math.max(1,sr.width),height=Math.max(1,sr.height);
        const cx=tr.left+tr.width/2-sr.left,cy=tr.top+tr.height/2-sr.top;
        const halfTextW=tr.width/2,halfTextH=tr.height/2;
        const extraX=Math.max(-80,Math.min(180,Number(frameOptions.extraX)||0));
        const extraY=Math.max(-80,Math.min(180,Number(frameOptions.extraY)||0));
        // Intersect each ray with one enclosing ellipse. A projected rectangle's
        // support distance creates two lobes and a pinched waist on vertical text.
        const paddedX=Math.max(2,halfTextW+extraX+22),paddedY=Math.max(2,halfTextH+extraY+22);
        const enclosure=Math.max(1,Math.hypot(halfTextW/paddedX,halfTextH/paddedY));
        const radiusX=paddedX*enclosure,radiusY=paddedY*enclosure;
        const clearDistance=(dx,dy)=>1/Math.hypot(dx/radiusX,dy/radiusY);
        const key=[width,height,cx,cy,tr.width,tr.height].map(v=>Math.round(v*2)/2).join(':');
        if(key===lastKey)return;lastKey=key;
        svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
        svg.style.left='0px';svg.style.top='0px';
        svg.style.width=`${width}px`;svg.style.height=`${height}px`;
        while(svg.firstChild)svg.removeChild(svg.firstChild);
        const defs=document.createElementNS(ns,'defs'),clip=document.createElementNS(ns,'clipPath');
        const clipId=`focus-rays-${this._handdrawnSeed(`${scene.id}|${scene.text}`)&65535}-${Math.random().toString(36).slice(2,8)}`;clip.id=clipId;
        const rect=document.createElementNS(ns,'rect');rect.setAttribute('width',String(width));rect.setAttribute('height',String(height));clip.appendChild(rect);defs.appendChild(clip);svg.appendChild(defs);
        const rays=document.createElementNS(ns,'g');rays.setAttribute('clip-path',`url(#${clipId})`);svg.appendChild(rays);
        let seed=this._handdrawnSeed(`${scene.id}|${scene.text}|focus-screen`)|0;
        const random=()=>{seed=(seed*1664525+1013904223)|0;return(seed>>>0)/4294967296;};
        const fmt=n=>Number(n).toFixed(1);
        const edgeDistance=angle=>{
          const dx=Math.cos(angle),dy=Math.sin(angle),hits=[];
          if(dx>0)hits.push((width-cx)/dx);else if(dx<0)hits.push((0-cx)/dx);
          if(dy>0)hits.push((height-cy)/dy);else if(dy<0)hits.push((0-cy)/dy);
          return Math.min(...hits.filter(v=>v>=0));
        };
        const count=Math.max(190,Math.min(340,Math.round((width+height)/4.4)));
        const phase=random()*Math.PI*2;
        for(let i=0;i<count;i++){
          const angle=phase+(Math.PI*2*i/count)+(random()-.5)*.012;
          const dx=Math.cos(angle),dy=Math.sin(angle),endR=edgeDistance(angle);
          const startR=clearDistance(dx,dy)+random()*10;
          if(endR<=startR+8)continue;
          const ex=cx+dx*endR,ey=cy+dy*endR;
          const nx=-dy,ny=dx;
          const category=i%13;
          if(category===0||category===5){
            const outerWidth=(category===0?2.2:1.1)+random()*(category===0?8.5:4.2);
            const innerWidth=.25+random()*.6;
            const d=`M ${fmt(cx+dx*startR+nx*innerWidth)} ${fmt(cy+dy*startR+ny*innerWidth)} L ${fmt(ex+nx*outerWidth)} ${fmt(ey+ny*outerWidth)} Q ${fmt(ex+dx*4+nx*outerWidth*.46)} ${fmt(ey+dy*4+ny*outerWidth*.46)} ${fmt(ex-nx*outerWidth)} ${fmt(ey-ny*outerWidth)} L ${fmt(cx+dx*startR-nx*innerWidth)} ${fmt(cy+dy*startR-ny*innerWidth)} Z`;
            const wedge=document.createElementNS(ns,'path');wedge.setAttribute('d',d);wedge.classList.add('sp-focus-wedge');wedge.style.opacity=String(.36+random()*.58);rays.appendChild(wedge);
          }else{
            const inset=category===2?random()*endR*.16:0;
            const line=document.createElementNS(ns,'path');
            line.setAttribute('d',`M ${fmt(cx+dx*(startR+inset))} ${fmt(cy+dy*(startR+inset))} L ${fmt(ex)} ${fmt(ey)}`);
            line.classList.add(category%3===0?'sp-focus-hairline':'sp-focus-ray');
            line.style.strokeWidth=String(category===1?.35+random()*.5:.65+random()*1.65);
            line.style.opacity=String(.32+random()*.56);rays.appendChild(line);
          }
        }
        // Broken, lighter companion strokes add a dry-ink edge without filling the page solid.
        for(let i=0;i<56;i++){
          const angle=phase+(Math.PI*2*(i+.42)/56)+(random()-.5)*.025;
          const dx=Math.cos(angle),dy=Math.sin(angle),endR=edgeDistance(angle);
          const startR=clearDistance(dx,dy)+10+random()*20;
          const r0=startR+(endR-startR)*(.12+random()*.36),r1=Math.min(endR,r0+35+random()*150);
          if(r1<=r0)continue;
          const p=document.createElementNS(ns,'path');p.setAttribute('d',`M ${fmt(cx+dx*r0)} ${fmt(cy+dy*r0)} L ${fmt(cx+dx*r1)} ${fmt(cy+dy*r1)}`);p.classList.add('sp-focus-dry');p.style.strokeWidth=String(.35+random()*.9);p.style.opacity=String(.18+random()*.32);rays.appendChild(p);
        }
      };
      // ResizeObserver cannot see entrance transforms. Track them briefly, but
      // the viewport artwork belongs only to this Scene while it is active.
      let trackingFrame=0,resizeObserver=null,lifecycleObserver=null,disposed=false,visible=false;
      const trackEntrance=()=>{
        if(trackingFrame||disposed||!isActive())return;
        let frames=0;
        const tick=()=>{
          trackingFrame=0;
          if(disposed||!frame.isConnected||!isActive())return;
          draw();
          if(++frames<90)trackingFrame=requestAnimationFrame(tick);
        };
        trackingFrame=requestAnimationFrame(tick);
      };
      const dispose=()=>{
        if(disposed)return;disposed=true;
        cancelAnimationFrame(trackingFrame);trackingFrame=0;
        resizeObserver?.disconnect();lifecycleObserver?.disconnect();
        sceneElement?.removeEventListener('transitionrun',trackEntrance);
        svg.remove();
      };
      const syncActive=()=>{
        if(disposed)return;
        if(!frame.isConnected||!stage.isConnected){dispose();return;}
        if(!isActive()){
          visible=false;svg.remove();
          cancelAnimationFrame(trackingFrame);trackingFrame=0;
          return;
        }
        if(svg.parentNode!==stage)stage.insertBefore(svg,this.els.scenes);
        if(!visible){visible=true;lastKey='';trackEntrance();}
      };
      sceneElement?.addEventListener('transitionrun',trackEntrance);
      if(typeof ResizeObserver==='function'){
        resizeObserver=new ResizeObserver(()=>{syncActive();draw();});
        resizeObserver.observe(stage);resizeObserver.observe(frame);resizeObserver.observe(text);
      }
      // Past Scene nodes stay mounted in stack mode. Observe their active class,
      // rather than waiting for the old text node to be removed from the DOM.
      lifecycleObserver=new MutationObserver(syncActive);
      lifecycleObserver.observe(this.els.scenes,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
      requestAnimationFrame(syncActive);
    }

    _mountHanddrawnFrame(frame,scene,presentation) {
      if(frame.dataset.frameType==='handdrawn-focus-screen'){
        frame.classList.add('sp-focus-screen-frame');
        this._mountFullScreenFocusRays(frame,scene,presentation);
        return;
      }
      const frameOptions=presentation?.frame||{};
      const extraX=Math.max(-80,Math.min(180,Number(frameOptions.extraX)||0));
      const extraY=Math.max(-80,Math.min(180,Number(frameOptions.extraY)||0));
      frame.style.setProperty('--sp-frame-extra-x',`${extraX}px`);
      frame.style.setProperty('--sp-frame-extra-y',`${extraY}px`);
      // Saved frame colors are explicit. Legacy balloons keep their original
      // white fill / dark ink even when the surrounding Player theme is dark.
      if(frameOptions.fill)frame.style.setProperty('--sp-frame-fill',String(frameOptions.fill));
      if(frameOptions.stroke)frame.style.setProperty('--sp-frame-stroke',String(frameOptions.stroke));
      if(Object.prototype.hasOwnProperty.call(frameOptions,'extraX')||Object.prototype.hasOwnProperty.call(frameOptions,'extraY'))frame.dataset.frameCustomPadding='true';
      const ns='http://www.w3.org/2000/svg';
      const svg=document.createElementNS(ns,'svg');
      svg.classList.add('sp-handdrawn-frame-svg');
      svg.setAttribute('aria-hidden','true');
      svg.setAttribute('preserveAspectRatio','none');
      const defs=document.createElementNS(ns,'defs');
      const filter=document.createElementNS(ns,'filter');
      const filterId=`sp-ink-bleed-${String(scene.id||'scene').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,24)}-${this._handdrawnSeed(scene.text)&65535}`;
      filter.id=filterId;
      filter.setAttribute('x','-5%');filter.setAttribute('y','-5%');filter.setAttribute('width','110%');filter.setAttribute('height','110%');
      const blur=document.createElementNS(ns,'feGaussianBlur');blur.setAttribute('stdDeviation','.72');
      filter.appendChild(blur);defs.appendChild(filter);svg.appendChild(defs);
      const makePath=(className)=>{const path=document.createElementNS(ns,'path');path.classList.add(className);svg.appendChild(path);return path;};
      const fill=makePath('sp-handdrawn-fill');
      const bleed=makePath('sp-handdrawn-bleed');bleed.setAttribute('filter',`url(#${filterId})`);
      const ghost=makePath('sp-handdrawn-ghost');
      const ink=makePath('sp-handdrawn-ink');
      const scuff=makePath('sp-handdrawn-scuff');
      frame.prepend(svg);
      let lastWidth=0,lastHeight=0;
      let fittedViewport='';
      const draw=(force=false, relayout=true)=>{
        if(!frame.isConnected)return;
        const text=frame.querySelector(':scope > .sp-text');
        const vertical=text&&frame.dataset.writingMode==='vertical-rl';
        const viewport=this.els.stage;
        const viewportKey=`${viewport.clientWidth}:${viewport.clientHeight}:${this.host.clientHeight}`;
        if(vertical&&!force&&fittedViewport===viewportKey)return;
        frame.classList.add('sp-frame-measuring');
        if(vertical){
          // Always fit the full text using its natural column height.
          text.style.position='relative';
          text.style.left='';
          text.style.top='';
          this._syncVerticalTextHeight(text);
          frame.style.width='fit-content';
          frame.style.height='';
          frame.style.padding='';
          const liveFrame=this.document?.scenes?.find(item=>item.id===scene.id)?.presentation?.frame||frameOptions;
          const liveExtraX=Math.max(-80,Math.min(180,Number(liveFrame.extraX)||0));
          const liveExtraY=Math.max(-80,Math.min(180,Number(liveFrame.extraY)||0));
          text.style.maxWidth='none';
          text.style.width='max-content';
          const measureRects=()=>{try{
            const range=document.createRange();
            range.selectNodeContents(text);
            const measured=[...range.getClientRects()].filter(item=>item.width>0&&item.height>0);
            range.detach?.();
            return measured.map(rect=>this._logicalRect(rect));
          }catch(_){return [];}};
          let rects=measureRects();
          const initialTextRect=this._logicalRect(text.getBoundingClientRect());
          let inkLeft=rects.length?Math.min(...rects.map(item=>item.left)):initialTextRect.left;
          let inkRight=rects.length?Math.max(...rects.map(item=>item.right)):initialTextRect.right;
          const fittedWidth=Math.ceil(Math.max(text.scrollWidth,inkRight-inkLeft,initialTextRect.width)+2);
          text.style.width=`${fittedWidth}px`;
          rects=measureRects();
          const fittedTextRect=this._logicalRect(text.getBoundingClientRect());
          inkLeft=rects.length?Math.min(...rects.map(item=>item.left)):fittedTextRect.left;
          inkRight=rects.length?Math.max(...rects.map(item=>item.right)):fittedTextRect.right;
          const inkTop=rects.length?Math.min(...rects.map(item=>item.top)):fittedTextRect.top;
          const inkBottom=rects.length?Math.max(...rects.map(item=>item.bottom)):fittedTextRect.bottom;
          const columns=new Set(rects.map(item=>Math.round((item.left-fittedTextRect.left)/3)*3)).size||1;
          const charCount=Array.from(String(scene.text||'')).filter(char=>char!=='\n').length;
          const shapeLevel=Math.max(Math.min(1,(columns-1)/3),Math.min(1,Math.max(0,(charCount-18)/58)));
          const mobile=(this.host.clientWidth||global.innerWidth)<=600;
          const padX=Math.max(0,(mobile?27:34)+shapeLevel*(mobile?8:12)+liveExtraX);
          const padY=Math.max(0,(mobile?30:38)+shapeLevel*(mobile?13:18)+liveExtraY);
          const inkWidth=Math.max(1,inkRight-inkLeft),inkHeight=Math.max(1,inkBottom-inkTop);
          text.style.position='absolute';
          text.style.margin='0';
          text.style.left=`${Math.round(padX-(inkLeft-fittedTextRect.left))}px`;
          text.style.top=`${Math.round(padY-(inkTop-fittedTextRect.top))}px`;
          frame.style.padding='0';
          frame.style.width=`${Math.ceil(inkWidth+padX*2)}px`;
          frame.style.height=`${Math.ceil(inkHeight+padY*2)}px`;
          frame.dataset.shapeLevel=String(shapeLevel);
          frame.dataset.inkFitted='true';
          fittedViewport=viewportKey;
        }
        const rect=this._logicalRect(frame.getBoundingClientRect());
        const width=Math.max(24,Math.round(rect.width*10)/10),height=Math.max(24,Math.round(rect.height*10)/10);
        frame.classList.remove('sp-frame-measuring');
        if(Math.abs(width-lastWidth)<.5&&Math.abs(height-lastHeight)<.5)return;
        lastWidth=width;lastHeight=height;
        svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
        const frameType=frame.dataset.frameType||'handdrawn-voice';
        const seed=this._handdrawnSeed(`${scene.id}|${scene.text}|${Math.round(width)}|${Math.round(height)}|${presentation.text?.writingMode||''}|${frameType}`);
        const shapeLevel=Math.max(0,Math.min(1,Number(frame.dataset.shapeLevel)||0));
        const primary=this._handdrawnPath(width,height,seed,0,shapeLevel,frameType);
        fill.setAttribute('d',primary);ink.setAttribute('d',primary);
        bleed.setAttribute('d',this._handdrawnPath(width,height,seed,1,shapeLevel,frameType));
        ghost.setAttribute('d',this._handdrawnPath(width,height,seed,2,shapeLevel,frameType));
        scuff.setAttribute('d',this._handdrawnPath(width,height,seed,3,shapeLevel,frameType));
        const dashA=26+(seed%17),dashB=3+((seed>>>5)%5),dashC=8+((seed>>>9)%9);
        scuff.setAttribute('stroke-dasharray',`${dashA} ${dashB} ${dashC} ${dashB+2}`);
        scuff.setAttribute('stroke-dashoffset',String(seed%29));
        const article=frame.closest('.sp-scene');
        if(vertical&&relayout&&article?.parentNode===this.els.scenes&&!article.classList.contains('entering'))requestAnimationFrame(()=>{
          if(!frame.isConnected||!this.document)return;
          const active=this.document.scenes?.[this._simultaneousBounds().start];
          const display=active?.presentation?.display||'stack';
          const entries=this._visibleScenes(display);
          const byId=new Map([...this.els.scenes.querySelectorAll('.sp-scene')].map(node=>[node.dataset.sceneId,node]));
          const present=entries.map(entry=>({entry,node:byId.get(entry.scene.id)})).filter(item=>item.node);
          const presentNodes=present.map(item=>item.node),presentEntries=present.map(item=>item.entry);
          if(display==='overlay'&&!presentEntries.some(entry=>this._simultaneousBounds(entry.index).id))this._positionOverlayNodes(presentNodes,presentEntries);
          else this._positionSceneNodes(presentNodes,presentEntries,0);
        });
      };
      frame._spDrawHanddrawnFrame=()=>draw(true);
      frame._spFitHanddrawnFrame=()=>{if(frame.dataset.writingMode==='vertical-rl')draw(false,false);};
      requestAnimationFrame(()=>draw());
      if(frame.dataset.writingMode==='vertical-rl'&&document.fonts?.status==='loading'){
        document.fonts.ready.then(()=>draw(true));
      }
      if(typeof ResizeObserver==='function'){
        const observer=new ResizeObserver(()=>{
          if(!frame.isConnected){observer.disconnect();return;}
          draw();
        });
        observer.observe(frame);
      }
    }


    _isIOSPresentationGuard() {
      try {
        return /AppleWebKit/i.test(navigator.userAgent||'') &&
          navigator.platform==='MacIntel' && (navigator.maxTouchPoints||0)>1;
      } catch (_) { return false; }
    }

    _isTextDefaultEmojiCapable(text) {
      if(!text || text.includes('\uFE0F') || text.includes('\uFE0E')) return false;
      try { return /\p{Emoji}/u.test(text) && !/\p{Emoji_Presentation}/u.test(text); }
      catch (_) { return false; }
    }

    _appendIOSPresentationSafeText(parent,value) {
      const source=String(value??'');
      if(!this._isIOSPresentationGuard()){ parent.textContent=source; return; }
      try{
        const seg=new Intl.Segmenter(undefined,{granularity:'grapheme'});
        for(const part of seg.segment(source)){
          const g=part.segment;
          if(this._isTextDefaultEmojiCapable(g)){
            const span=document.createElement('span');
            span.className='sp-ios-text-default';
            if(g==='\u2708') span.classList.add('sp-ios-text-default-airplane');
            span.textContent=g;
            parent.appendChild(span);
          }else parent.appendChild(document.createTextNode(g));
        }
      }catch(_){ parent.textContent=source; }
    }

    _renderRichText(node, scene, displayText = null) {
      const source = String(displayText ?? scene?.text ?? '');
      const ranges = Array.isArray(scene?.richText?.ranges) ? scene.richText.ranges : [];
      const content = Array.isArray(scene?.content) ? scene.content.filter(x => x?.type === 'table' || x?.type === 'linkCard') : [];
      const tables = content.filter(x => x?.type === 'table');
      const linkCards = content.filter(x => x?.type === 'linkCard');
      node.classList.remove('sp-has-ruby');
      if (!ranges.length && !content.length) { node.textContent = source; return false; }
      node.textContent = '';
      const tableById = new Map(tables.map(t => [String(t.id||''), t]));
      const cardById = new Map(linkCards.map(card => [String(card.id||''), card]));
      const blockRanges = ranges.filter(r =>
        (r?.kind === 'table' && tableById.has(String(r.tableId||''))) ||
        (r?.kind === 'linkCard' && cardById.has(String(r.cardId||'')))
      ).map(r => ({...r,start:Math.max(0,Number(r.start)||0),end:Math.min(source.length,Number(r.end)||0)}))
        .sort((a,b)=>a.start-b.start);
      const rangedCardIds = new Set(blockRanges.filter(r=>r.kind==='linkCard').map(r=>String(r.cardId||'')));
      linkCards.forEach(card=>{const id=String(card.id||'');if(id&&!rangedCardIds.has(id))blockRanges.push({kind:'linkCard',cardId:id,start:source.length,end:source.length});});
      blockRanges.sort((a,b)=>a.start-b.start);
      const normal = ranges.filter(r => r?.kind !== 'table' && r?.kind !== 'linkCard').map(r=>({...r,start:Math.max(0,Number(r.start)||0),end:Math.min(source.length,Number(r.end)||0)})).filter(r=>r.end>r.start);
      const rubies=normal.filter(r=>r.kind==='ruby'&&String(r.reading||'').trim()&&!source.slice(r.start,r.end).includes('\n')).sort((a,b)=>a.start-b.start);
      // AHAKO TCY: adjacent TCY ranges are one visual short-horizontal run.
      // This keeps things such as ꉂ🤣𐤔 together even when Studio stored the
      // emoji/surrogate pieces as neighbouring ranges.
      const mergedTcy=normal.filter(r=>r.kind==='orientation'&&r.orientation==='tcy').sort((a,b)=>a.start-b.start).reduce((out,r)=>{
        const last=out[out.length-1];
        if(last&&r.start<=last.end){last.end=Math.max(last.end,r.end);}
        else out.push({start:r.start,end:r.end});
        return out;
      },[]);
      node.classList.toggle('sp-has-ruby',rubies.length>0);
      const appendTextRange=(from,to)=>{
        const rubyNodes=new Map();
        if(to<=from)return;
        const cuts=new Set([from,to]);
        normal.forEach(r=>{
          if(r.end>from&&r.start<to&&!(r.kind==='orientation'&&r.orientation==='tcy')){cuts.add(Math.max(from,r.start));cuts.add(Math.min(to,r.end));}
        });
        mergedTcy.forEach(r=>{if(r.end>from&&r.start<to){cuts.add(Math.max(from,r.start));cuts.add(Math.min(to,r.end));}});
        // Split color emoji at grapheme boundaries (UTF-16 offsets) only when
        // they are not inside an explicit TCY run. Emoji outside TCY still get
        // automatic upright rendering on iPhone.
        // emoji glyph gets the iPhone vertical-orientation workaround.
        try {
          const slice=source.slice(from,to);
          const seg=(typeof Intl!=='undefined'&&Intl.Segmenter)?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
          if(seg){ for(const part of seg.segment(slice)){
            const _g=part.segment;
            const _vs15=_g.includes('\uFE0E');
            const _vs16=_g.includes('\uFE0F');
            const _iosTextDefault=this._isIOSPresentationGuard()&&this._isTextDefaultEmojiCapable(_g);
            const _emojiPresentation=!_vs15&&(_vs16||/\p{Emoji_Presentation}/u.test(_g)||/\p{Regional_Indicator}/u.test(_g)||_g.includes('\u20E3'));
            const _airplaneText=(_g==='\u2708\uFE0E'||_g==='\u2708');
            if(_emojiPresentation||_airplaneText||_iosTextDefault){
              const ga=from+part.index, gb=ga+part.segment.length;
              const inTcy=mergedTcy.some(r=>r.start<=ga&&r.end>=gb);
              if(!inTcy){cuts.add(ga);cuts.add(gb);}
            }
          } }
        } catch (_) {}
        const points=[...cuts].sort((a,b)=>a-b);
        for(let i=0;i<points.length-1;i++){
          const a=points[i],b=points[i+1]; if(b<=a)continue;
          const span=document.createElement('span');
          const active=normal.filter(r=>r.start<=a&&r.end>=b);
          const visualTcy=mergedTcy.find(r=>r.start<=a&&r.end>=b);
          const segmentText=source.slice(a,b);
          const _iosTextDefaultSegment=!visualTcy&&this._isIOSPresentationGuard()&&this._isTextDefaultEmojiCapable(segmentText);
          if(_iosTextDefaultSegment){span.classList.add('sp-ios-text-default');if(segmentText==='\u2708')span.classList.add('sp-ios-text-default-airplane');}
          // Rich Text Player v0.18: list markers live in canonical Scene text.
          // Never synthesize a bullet from semantic ranges; that can decorate an
          // unrelated repeated word when offsets were re-anchored fuzzily.
          span.textContent=segmentText;
          active.forEach(r=>{
            if(r.kind==='heading'){span.classList.add('sp-rich-heading',`sp-rich-h${Math.max(1,Math.min(6,Number(r.level)||2))}`);}
            if(r.kind==='quote')span.classList.add('sp-rich-quote');
            if(r.kind==='listItem')span.classList.add('sp-rich-list-item');
            if(r.kind==='paragraph')span.classList.add('sp-rich-paragraph');
            if(r.kind==='span'&&r.style?.bold)span.classList.add('sp-rich-bold');
            if(r.kind==='span'&&r.style?.italic)span.classList.add('sp-rich-italic');
            if(r.kind==='span'&&r.style?.color)span.style.color=String(r.style.color);
            if(r.kind==='span'&&r.style?.fontFamily){const richFonts={serif:'var(--sp-font-serif)',sans:'var(--sp-font-sans)',mono:'var(--sp-font-mono)'};span.style.fontFamily=richFonts[String(r.style.fontFamily)]||String(r.style.fontFamily);}
            if(r.kind==='span'&&Number(r.style?.fontScale)>0)span.style.fontSize=`${Number(r.style.fontScale)}em`;
            if(r.kind==='span'&&Number(r.style?.fontSizePx)>0)span.style.fontSize=`${Math.max(8,Math.min(420,Number(r.style.fontSizePx)))}px`; 
            if(r.kind==='orientation'&&(r.orientation==='sideways'||r.orientation==='upright'))span.style.textOrientation=r.orientation;
          });
          // AHAKO short-horizontal TCY: preserve readable glyph size and allow
          // a little horizontal overflow instead of crushing 3-4 characters
          // into one vertical-cell width. 1-2 chars stay natural; 3-4 chars
          // are gently condensed, never miniaturised.
          // AHAKO V14: keep TCY inside the native vertical inline flow.
          // Do NOT switch the span itself to horizontal writing-mode: doing so
          // gives the run its own block-axis box and visibly shifts it left.
          // text-combine-upright keeps the glyph run centered on the same
          // vertical column as ordinary Japanese glyphs.
          if (visualTcy && this._isIOSWebKit() && scene?.presentation?.text?.writingMode === 'vertical-rl') {
            const run = document.createElement('span');
            run.textContent = segmentText;
            span.replaceChildren(run);
            span.removeAttribute('data-sp-text-orientation');
            span.style.setProperty('text-combine-upright','none','important');
            span.style.setProperty('-webkit-text-combine','none','important');
            // The synthesized central baseline aligns this empty vertical cell with CJK text.
            // 'middle' adds half the parent x-height toward the right in vertical-rl.
            span.style.cssText += ';display:inline-block;position:relative;width:1em;height:1em;vertical-align:baseline;';
            run.style.cssText = 'position:absolute;left:50%;top:50%;writing-mode:horizontal-tb;white-space:pre;line-height:1;letter-spacing:normal;transform:translate(-50%,-50%);';
            const length = Array.from(segmentText).length;
            if (length > 2) run.style.transform += ' scaleX(' + Math.min(1, 2.6 / length) + ')';
          } else if(visualTcy){
            const glyphs=Array.from(segmentText).length;
            span.style.textCombineUpright='all';
            span.style.webkitTextCombine='horizontal';
            span.style.textOrientation='upright';
            span.style.webkitTextOrientation='upright';
            span.style.whiteSpace='nowrap';
            span.style.transformOrigin='center center';
            if(glyphs===3) span.style.transform='scaleX(.86)';
            else if(glyphs>=4) span.style.transform='scaleX(.68)';
          }
          // Emoji outside an explicit TCY range also stay in the native
          // vertical inline flow; combining the single grapheme makes its
          // center identical to the surrounding Japanese column.
          if(!_iosTextDefaultSegment&&(!segmentText.includes('\uFE0E'))&&(segmentText.includes('\uFE0F')||/\p{Emoji_Presentation}/u.test(segmentText)||/\p{Regional_Indicator}/u.test(segmentText)||segmentText.includes('\u20E3'))){
            span.style.textCombineUpright='all';
            span.style.webkitTextCombine='horizontal';
            span.style.textOrientation='upright';
            span.style.webkitTextOrientation='upright';
          }
          // Keep undecorated text in text nodes. Fragmented inline spans plus
          // ruby and pretty wrapping can produce short lines on WebKit.
          const content=span.className||span.getAttribute('style')?span:document.createTextNode(segmentText);
          const annotation=rubies.find(r=>r.start<=a&&r.end>=b&&r.start>=from&&r.end<=to);
          if(annotation){
            let group=rubyNodes.get(annotation);
            if(!group){
              const ruby=document.createElement('ruby');ruby.className='sp-rich-ruby';
              const base=document.createElement('span');base.className='sp-ruby-base';
              const rt=document.createElement('rt');rt.textContent=String(annotation.reading);rt.setAttribute('contenteditable','false');
              ruby.append(base,rt);node.appendChild(ruby);group={base};rubyNodes.set(annotation,group);
            }
            group.base.appendChild(content);
          }else node.appendChild(content);
        }
      };
      let cursor=0;
      blockRanges.forEach(r=>{
        appendTextRange(cursor,r.start);
        if(r.kind==='table'){
          const table=tableById.get(String(r.tableId||''));
          const tableCard=document.createElement('div');tableCard.className='sp-rich-table-card';tableCard.dataset.tableId=String(table?.id||r.tableId||'');
          const wrap=document.createElement('div');wrap.className='sp-rich-table-scroll';
          wrap.appendChild(this._buildRichTable(table));tableCard.appendChild(wrap);
          tableCard.addEventListener('click',e=>e.stopPropagation());
          node.appendChild(tableCard);
        }else{
          const data=cardById.get(String(r.cardId||''));
          const href=(()=>{try{const u=new URL(String(data?.url||''));return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?u.href:'';}catch(_){return '';}})();
          const card=document.createElement('a');card.className='sp-rich-link-card';card.dataset.cardId=String(data?.id||r.cardId||'');card.href=href||'#';card.target='_blank';card.rel='noopener noreferrer';card.setAttribute('aria-label',String(data?.title||'外部リンク'));
          const copy=document.createElement('span');copy.className='sp-rich-link-card-copy';
          const title=document.createElement('strong');title.textContent=String(data?.title||href||'リンク');
          const description=document.createElement('span');description.className='sp-rich-link-card-description';description.textContent=String(data?.description||'');
          const site=document.createElement('small');site.textContent=String(data?.siteName||(()=>{try{return new URL(href).hostname;}catch(_){return '';}})());
          copy.append(title,description,site);card.appendChild(copy);
          const imageUrl=(()=>{try{const u=new URL(String(data?.image||''));return /^https?:$/.test(u.protocol)?u.href:'';}catch(_){return '';}})();
          if(imageUrl){card.classList.add('has-image');const image=document.createElement('img');image.className='sp-rich-link-card-image';image.src=imageUrl;image.alt='';image.loading='lazy';image.referrerPolicy='no-referrer';image.onerror=()=>{image.remove();card.classList.remove('has-image');};card.appendChild(image);}
          card.addEventListener('click',e=>{e.stopPropagation();if(!href)e.preventDefault();});
          node.appendChild(card);
        }
        cursor=Math.max(cursor,r.end);
      });
      appendTextRange(cursor,source.length);
      return true;
    }

    _buildRichTable(table) {
      const el=document.createElement('table'); el.className='sp-rich-table';
      const rows=Array.isArray(table?.rows)?table.rows:[]; const headerRows=Math.max(0,Number(table?.headerRows)||0);
      rows.forEach((row,ri)=>{const tr=document.createElement('tr');(Array.isArray(row)?row:[]).forEach(cell=>{const c=document.createElement(ri<headerRows?'th':'td');c.textContent=String(cell??'');tr.appendChild(c);});el.appendChild(tr);});
      return el;
    }

    _openRichTable(table) {
      const overlay=document.createElement('div'); overlay.className='sp-rich-table-overlay'; overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-modal','true');
      const panel=document.createElement('div'); panel.className='sp-rich-table-full';
      const head=document.createElement('div'); head.className='sp-rich-table-full-head';
      const title=document.createElement('strong'); title.textContent='表';
      const close=document.createElement('button'); close.type='button'; close.textContent='×'; close.setAttribute('aria-label','閉じる');
      head.append(title,close); const scroll=document.createElement('div'); scroll.className='sp-rich-table-full-scroll'; scroll.appendChild(this._buildRichTable(table)); panel.append(head,scroll); overlay.appendChild(panel);
      const previousOverflow=document.documentElement.style.overflow;
      const dismiss=()=>{document.removeEventListener('keydown',onKey,true);document.documentElement.style.overflow=previousOverflow;overlay.remove();};
      const onKey=(e)=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismiss();}};
      close.addEventListener('click',(e)=>{e.preventDefault();e.stopPropagation();dismiss();});
      overlay.addEventListener('click',(e)=>{e.preventDefault();e.stopPropagation();if(e.target===overlay)dismiss();});
      panel.addEventListener('click',e=>e.stopPropagation());
      document.addEventListener('keydown',onKey,true);
      document.documentElement.style.overflow='hidden';
      document.body.appendChild(overlay);
      requestAnimationFrame(()=>{try{close.focus({preventScroll:true});}catch(_){close.focus();}});
    }

    _commentReactionValue(presentation) {
      const c=presentation?.webComment||{},r=c.reaction||{};
      if(r.mode==='dynamic')return Math.max(0,Number(r.start)||0);
      if(r.mode==='random')return Math.max(0,Number(r.value ?? c.likes)||0);
      return Math.max(0,Number(c.likes ?? r.value)||0);
    }

    _startCommentReactionCounter(node,presentation) {
      const c=presentation?.webComment||{},r=c.reaction||{};
      if(!node||r.mode!=='dynamic')return;
      const start=Math.max(0,Number(r.start)||0),end=Math.max(0,Number(r.end)||0);
      const delay=Math.max(0,Number(r.delay)||0)*1000,duration=Math.max(.05,Number(r.duration)||3)*1000;
      const curve=r.curve||'burst';
      const begin=()=>{
        const t0=performance.now();
        const tick=now=>{
          let x=Math.min(1,(now-t0)/duration),y=x;
          if(curve==='ease')y=x*x;
          else if(curve==='burst')y=x<.28?.18*(x/.28):.18+.82*(1-Math.pow(1-(x-.28)/.72,3));
          else if(curve==='wave'){
            const smooth=t=>t*t*(3-2*t);
            if(x<.14)y=.04*smooth(x/.14);
            else if(x<.31)y=.04+.22*smooth((x-.14)/.17);
            else if(x<.49)y=.26+.07*smooth((x-.31)/.18);
            else if(x<.68)y=.33+.39*smooth((x-.49)/.19);
            else if(x<.83)y=.72+.05*smooth((x-.68)/.15);
            else y=.77+.23*smooth((x-.83)/.17);
          }else if(curve==='initial'){
            y=1-Math.pow(1-x,4);
          }else if(curve==='fire'){
            if(x<.48)y=.08*(x/.48);
            else y=.08+.92*Math.pow((x-.48)/.52,.34);
          }else if(curve==='steps'){
            const steps=8;y=Math.floor(x*steps)/steps;if(x>=1)y=1;
          }else if(curve==='irregular'){
            const points=[[0,0],[.08,.015],[.17,.02],[.23,.09],[.35,.11],[.43,.27],[.58,.29],[.64,.51],[.77,.55],[.83,.81],[.94,.84],[1,1]];
            for(let i=1;i<points.length;i++){if(x<=points[i][0]){const a=points[i-1],b=points[i],t=(x-a[0])/(b[0]-a[0]);y=a[1]+(b[1]-a[1])*t;break;}}
          }else if(curve==='decay'){
            y=1-Math.pow(1-x,2.35);
          }
          node.textContent=`♡ ${Math.round(start+(end-start)*y)}`;
          if(x<1)requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      if(delay)setTimeout(begin,delay);else begin();
    }


    _attachFlowComments(article,presentation,active=true) {
      const stage=this.els?.stage;
      if(stage)stage.querySelectorAll(':scope > .sp-flow-comments-layer').forEach(node=>node.remove());
      const fc=presentation?.flowComments||{};
      if(!active||!stage||!fc.enabled||!Array.isArray(fc.comments)||!fc.comments.length)return;
      const layer=document.createElement('div');
      layer.className='sp-flow-comments-layer';
      // Mount directly on the Player stage. A fixed child inside a Scene can be
      // trapped by transformed/clipped Scene ancestors and disappear entirely.
      Object.assign(layer.style,{position:'absolute',inset:'0',overflow:'hidden',pointerEvents:'none',zIndex:'214'});
      const density=String(fc.density||'normal');
      const laneCount=density==='danmaku'?12:density==='many'?10:density==='few'?7:9;
      const laneReady=new Array(laneCount).fill(0);
      const comments=fc.comments.map((raw,i)=>({raw,i})).sort((a,b)=>{
        const ar=a.raw?.role==='manual'?0:1,br=b.raw?.role==='manual'?0:1;
        return ar-br||(Number(a.raw?.delay)||0)-(Number(b.raw?.delay)||0)||a.i-b.i;
      });
      comments.forEach(({raw,i})=>{
        const text=String(raw?.text||'').trim();if(!text)return;
        const manual=raw?.role==='manual';
        const el=document.createElement('span');el.className='sp-flow-comment';el.textContent=text;
        const requested=Math.max(0,(Number(raw.delay)||0)*1000);
        let lane;
        if(manual){
          // Important comments reserve the earliest free lane so extras cannot bury them.
          lane=laneReady.indexOf(Math.min(...laneReady));
        }else if(Number.isFinite(Number(raw.lane))){
          lane=Math.abs(Math.floor(Number(raw.lane)))%laneCount;
        }else{
          lane=laneReady.indexOf(Math.min(...laneReady));
        }
        const startAt=Math.max(requested,laneReady[lane]);
        const top=3+(lane*(92/Math.max(1,laneCount-1)));
        const size=Math.max(14,Math.min(34,Number(raw.size)||20));
        // Existing v0.1 values were 7-14s; clamp them so old Scenes also feel like flowing comments.
        const hinted=Number(raw.speed);
        const natural=2.8+Math.min(2.0,text.length*.055);
        const baseDuration=Number.isFinite(hinted)?hinted:natural;
        const durationSec=Math.max(1.9,Math.min(4.1,baseDuration*.70));
        // Reserve a lane only until the previous comment has moved far enough left, not until it exits.
        const spacing=Math.max(520,Math.min(1450,700+text.length*22));
        laneReady[lane]=startAt+spacing;
        Object.assign(el.style,{position:'absolute',left:'100%',top:`${top}%`,whiteSpace:'nowrap',fontSize:`${size}px`,fontWeight:'700',lineHeight:'1.15',color:String(raw.color||'#FFFFFF'),textShadow:'0 2px 4px rgba(0,0,0,.98),0 0 7px rgba(0,0,0,.9),0 0 14px rgba(0,0,0,.62)',willChange:'transform',opacity:'0'});
        layer.appendChild(el);
        const start=()=>{if(!el.isConnected)return;el.style.opacity='1';const distance=(layer.clientWidth||window.innerWidth||800)+(el.offsetWidth||200)+64;const anim=el.animate([{transform:'translateX(0)'},{transform:`translateX(-${distance}px)`}],{duration:durationSec*1000,easing:'linear',fill:'forwards'});anim.onfinish=()=>{el.style.opacity='0';};};
        setTimeout(start,startAt);
      });
      stage.appendChild(layer);
    }

    _logTimeText(scene, presentation = scene?.presentation || {}) {
      const lt=presentation.logTime||{};
      let mode=String(lt.mode||'');
      if(!mode && presentation.view==='web-board' && presentation.webBoard?.date)mode='work';
      if(mode==='none'||!mode)return '';
      if(mode==='work')return String(lt.workTime||presentation.webBoard?.date||'');
      if(mode==='edit')return String(lt.editedAt||'');
      if(mode==='reader'){
        const d=new Date(),z=n=>String(n).padStart(2,'0'),wd=['日','月','火','水','木','金','土'][d.getDay()];
        return `${d.getFullYear()}/${z(d.getMonth()+1)}/${z(d.getDate())}(${wd}) ${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;
      }
      if(mode==='relative')return String(lt.relativeText||'1時間前');
      return '';
    }


    _chatReadKey(scene) {
      if(!scene || typeof scene!=='object')return '';
      const explicit=String(scene.id||'').trim();
      if(explicit)return `id:${explicit}`;
      let key=this.chatReadSceneKeys.get(scene);
      if(!key){key=`anon:${++this.chatReadSceneKeySeq}`;this.chatReadSceneKeys.set(scene,key);}
      return key;
    }


    _messageStateKey(scene) { return `message:${this._chatReadKey(scene)}`; }

    _messageStateInfo(scene, presentation = scene?.presentation || {}) {
      const raw=presentation.messageState||{};
      const mode=String(raw.mode||'normal');
      const delay=Math.max(0,Math.min(300,Number(raw.delay||0)));
      return {mode:mode==='deleted'?'deleted':'normal',delay};
    }

    _messageStateDeleted(scene, presentation = scene?.presentation || {}) {
      const info=this._messageStateInfo(scene,presentation);
      if(info.mode!=='deleted')return false;
      if(info.delay<=0)return true;
      const started=this.messageStateStartedAt.get(this._messageStateKey(scene));
      return Number.isFinite(started)&&(Date.now()-started)>=info.delay*1000;
    }

    _scheduleMessageState(scene,presentation = scene?.presentation || {}) {
      const info=this._messageStateInfo(scene,presentation);
      if(info.mode!=='deleted'||info.delay<=0)return;
      const key=this._messageStateKey(scene);
      if(!this.messageStateStartedAt.has(key))this.messageStateStartedAt.set(key,Date.now());
      const remain=Math.max(0,info.delay*1000-(Date.now()-this.messageStateStartedAt.get(key)));
      const apply=()=>{
        this.host.querySelectorAll(`[data-message-state-key="${key}"]`).forEach(n=>{
          n.classList.add('is-message-deleted');
          const text=n.querySelector('.sp-message-state-text');if(text)text.hidden=false;
          if(n.classList.contains('sp-chat-row')){
            n.querySelectorAll('.sp-chat-message-visual').forEach(el=>{el.hidden=true;el.style.setProperty('display','none','important');});
          }else{
            const original=n.querySelector('.sp-message-original');if(original)original.hidden=true;
          }
        });
        if(this.historyOpen)this._renderHistory();
      };
      if(remain<=0){setTimeout(apply,0);return;}
      if(this.messageStateTimers.has(key))return;
      this.messageStateTimers.set(key,setTimeout(()=>{this.messageStateTimers.delete(key);apply();},remain));
    }

    _chatReadMode(scene, presentation = scene?.presentation || {}) {
      if(this._messageStateInfo(scene,presentation).mode==='deleted')return 'none';
      const chat=presentation.chat||{};
      const mode=String(chat.readMode||'').trim();
      if(['none','individual','auto','manual'].includes(mode))return mode;
      return chat.readStatus==='read'?'individual':'none';
    }

    _chatReadGroupInfo(scene, presentation = scene?.presentation || {}) {
      const mode=this._chatReadMode(scene,presentation);
      const scenes=Array.isArray(this.document?.scenes)?this.document.scenes:[];
      const index=scenes.indexOf(scene);
      if(mode==='none'||index<0)return {mode,key:'',members:[],end:scene};
      if(mode==='individual')return {mode,key:`individual:${this._chatReadKey(scene)}`,members:[scene],end:scene};
      if(mode==='manual'){
        const gid=String(presentation.chat?.readGroupId||'').trim();
        if(!gid)return {mode:'individual',key:`individual:${this._chatReadKey(scene)}`,members:[scene],end:scene};
        const members=scenes.filter(sc=>{const pr=sc?.presentation||{};return pr.view==='chat'&&pr.text?.align==='right'&&this._chatReadMode(sc,pr)==='manual'&&String(pr.chat?.readGroupId||'').trim()===gid;});
        return {mode,key:`manual:${gid}`,members,end:members[members.length-1]||scene};
      }
      // auto: contiguous sender-side messages using auto mode are one timing group.
      let a=index,b=index;
      while(a>0){const sc=scenes[a-1],pr=sc?.presentation||{};if(!(pr.view==='chat'&&pr.text?.align==='right'&&this._chatReadMode(sc,pr)==='auto'))break;a--;}
      while(b+1<scenes.length){const sc=scenes[b+1],pr=sc?.presentation||{};if(!(pr.view==='chat'&&pr.text?.align==='right'&&this._chatReadMode(sc,pr)==='auto'))break;b++;}
      const members=scenes.slice(a,b+1);
      return {mode,key:`auto:${a}:${b}`,members,end:scenes[b]||scene};
    }

    _chatReadGroupEnd(scene, presentation = scene?.presentation || {}) {
      const g=this._chatReadGroupInfo(scene,presentation);return !!g.key&&g.end===scene;
    }

    _chatReadDelayMs(scene, presentation = scene?.presentation || {}) {
      const mode=this._chatReadMode(scene,presentation);if(mode==='none')return 0;
      const g=this._chatReadGroupInfo(scene,presentation), endp=g.end?.presentation||presentation;
      return Math.max(0,Math.min(300000,Number(endp.chat?.readDelay||0)*1000));
    }

    _chatReadVisible(scene, presentation = scene?.presentation || {}) {
      const g=this._chatReadGroupInfo(scene,presentation);if(!g.key)return false;
      const delay=this._chatReadDelayMs(scene,presentation);if(delay<=0)return this.chatReadStartedAt.has(g.key);
      const started=this.chatReadStartedAt.get(g.key);return Number.isFinite(started)&&(Date.now()-started)>=delay;
    }

    _scheduleChatRead(scene, presentation = scene?.presentation || {}) {
      const g=this._chatReadGroupInfo(scene,presentation);if(!g.key||g.end!==scene)return;
      const delay=this._chatReadDelayMs(scene,presentation);
      if(!this.chatReadStartedAt.has(g.key))this.chatReadStartedAt.set(g.key,Date.now());
      const remain=Math.max(0,delay-(Date.now()-this.chatReadStartedAt.get(g.key)));
      const reveal=()=>{
        const key=g.key;
        this.host.querySelectorAll('.sp-chat-read[data-chat-read-group]').forEach(n=>{if(n.dataset.chatReadGroup===key)n.classList.remove('is-pending');});
        if(this.historyOpen)this._renderHistory();
      };
      // The scene article is still detached while _renderScene() is building it.
      // In particular, an individual receipt with 0s (or a Studio re-render that
      // has already consumed its delay) used to call reveal() before the new
      // .sp-chat-read node was mounted.  The receipt then appeared only after a
      // later Scene/render, which made Individual mode look inconsistent.
      // Always reveal on/after the next paint once the node can exist in host.
      const revealMounted=()=>{
        if(typeof requestAnimationFrame==='function')requestAnimationFrame(reveal);
        else setTimeout(reveal,0);
      };
      if(remain<=0){revealMounted();return;}
      if(this.chatReadTimers.has(g.key))return;
      const timer=setTimeout(()=>{this.chatReadTimers.delete(g.key);revealMounted();},remain);
      this.chatReadTimers.set(g.key,timer);
    }

    _chatTimeParts(scene, presentation = scene?.presentation || {}) {
      const raw=this._logTimeText(scene,presentation);
      if(!raw)return {raw:'',time:'',dateKey:'',dateLabel:''};
      const m=String(raw).match(/(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})(?:\([^)]*\))?\s+(\d{1,2}):(\d{2})(?::\d{2})?/);
      if(!m)return {raw:String(raw),time:String(raw),dateKey:'',dateLabel:''};
      const y=Number(m[1]),mo=Number(m[2]),d=Number(m[3]),hh=String(m[4]).padStart(2,'0'),mm=m[5];
      const dt=new Date(y,mo-1,d);
      const z=n=>String(n).padStart(2,'0');
      const key=`${y}-${z(mo)}-${z(d)}`;
      const today=new Date();today.setHours(0,0,0,0);
      const yesterday=new Date(today);yesterday.setDate(today.getDate()-1);
      const same=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
      const wd=['日','月','火','水','木','金','土'][dt.getDay()];
      return {raw:String(raw),time:`${hh}:${mm}`,dateKey:key,dateLabel:same(dt,yesterday)?'昨日':`${mo}/${d}(${wd})`};
    }

    _chatContinues(previous, scene) {
      const a=previous?.presentation||{}, b=scene?.presentation||{};
      if(a.view!=='chat'||b.view!=='chat'||!previous?.text||!scene?.text)return false;
      if((a.text?.align==='right')!==(b.text?.align==='right'))return false;
      if(this._messageStateInfo(previous,a).mode==='deleted'||this._messageStateInfo(scene,b).mode==='deleted')return false;
      if(this._chatDateSeparator(scene,b))return false;
      const ac=a.chat||{},bc=b.chat||{};
      if(ac.speakerId&&bc.speakerId)return ac.speakerId===bc.speakerId;
      const an=String(previous.subText||'').trim(),bn=String(scene.subText||'').trim();
      if(an&&bn)return an===bn;
      const ai=ac.icon||ac.iconPreset,bi=bc.icon||bc.iconPreset;
      return !!ai&&ai===bi;
    }

    _chatDateSeparator(scene, presentation = scene?.presentation || {}) {
      const cur=this._chatTimeParts(scene,presentation);
      if(!cur.dateKey)return '';
      const scenes=Array.isArray(this.document?.scenes)?this.document.scenes:[];
      const index=scenes.indexOf(scene);
      if(index<=0)return '';
      for(let i=index-1;i>=0;i--){
        const prev=scenes[i],pp=prev?.presentation||{};
        if(pp.view!=='chat')break;
        const old=this._chatTimeParts(prev,pp);
        if(!old.dateKey)continue;
        return old.dateKey!==cur.dateKey?cur.dateLabel:'';
      }
      return '';
    }



    _hasCredits(p={}) { return p?.credits?.enabled===true || (p?.view==='credits' && p?.credits?.enabled!==false); }

    _creditsNode(scene, presentation, active=false) {
      const m=presentation.credits||{},roll=m.mode==='roll'&&active;
      const wrap=document.createElement('section');wrap.className='sp-credits'+(roll?' is-roll':'');
      wrap.dataset.creditsMode=m.mode||'card';
      const endMode=['hold','reveal'].includes(m.endMode)?m.endMode:'exit';wrap.dataset.endMode=endMode;wrap.style.setProperty('--credits-delay',`${Math.max(0,Math.min(60,Number(m.startDelay)||0))}s`);wrap.style.setProperty('--credits-reveal-delay',`${Math.max(0,Math.min(60,Number(m.revealDelay)||0))}s`);
      wrap.dataset.surface=m.surface==='none'?'none':'card';wrap.dataset.columns=Number(m.columns)===2?'2':'1';
      wrap.style.setProperty('--credits-size',`${Math.max(12,Math.min(48,Number(m.fontSize)||22))}px`);
      wrap.style.setProperty('--credits-gap',`${Math.max(8,Math.min(80,Number(m.gap)||28))}px`);
      wrap.style.setProperty('--credits-duration',`${Math.max(5,Math.min(600,Number(m.duration)||30))}s`);
      wrap.style.setProperty('--credits-align',m.align==='left'?'left':'center');
      wrap.style.setProperty('--credits-opacity',String(Math.max(0,Math.min(1,Number.isFinite(Number(m.opacity))?Number(m.opacity):.72))));
      if(m.colorMode==='custom'&&/^#[0-9a-f]{3,8}$/i.test(m.color||''))wrap.style.color=m.color;
      const viewport=document.createElement('div');viewport.className='sp-credits-viewport';
      const list=document.createElement('div');list.className='sp-credits-list';
      const applyCreditStyle=(node,style)=>{if(style&&typeof style==='object'&&Object.keys(style).length){const family=node.style.fontFamily;this._applyTextStyle(node,style,false);if(!style.fontFamily)node.style.fontFamily=family||'';}};
      const setField=(node,key,index)=>{node.dataset.creditField=key;if(index!==undefined)node.dataset.creditIndex=String(index);const holder=index===undefined?m:entries[index];this._renderRichText(node,{text:String(holder?.[key]||''),richText:holder?.richTextFields?.[key]});};
      const entries=Array.isArray(m.entries)?m.entries:[];
      const title=document.createElement('div');title.className='sp-credits-title';title.textContent=m.title||'';setField(title,'title');applyCreditStyle(title,m.titleStyle);list.appendChild(title);
      entries.forEach((entry,index)=>{
        if(!entry||typeof entry!=='object')return;
        if(entry.kind==='spacer'){
          const space=document.createElement('div');space.className='sp-credits-spacer';space.setAttribute('aria-hidden','true');
          const height=Number(entry.height);space.style.height=`${Number.isFinite(height)?Math.max(0,Math.min(240,height)):40}px`;list.appendChild(space);return;
        }
        if(entry.kind==='heading'){
          const section=document.createElement('div');section.className='sp-credits-section';
          let url='';try{const u=new URL(String(entry.url||''));if(/^https?:$/.test(u.protocol))url=u.href;}catch(_){}
          const label=document.createElement(url?'a':'div');label.className='sp-credits-name';if(url){label.href=url;label.target='_blank';label.rel='noopener noreferrer';}
          if(entry.logoUrl){const img=document.createElement('img');img.className='sp-credits-logo';img.src=String(entry.logoUrl);img.alt=String(entry.heading||entry.name||'');label.appendChild(img);}
          const text=document.createElement('span'),key=entry.heading?'heading':'name';setField(text,key,index);applyCreditStyle(text,entry.styles?.[key]);label.appendChild(text);section.appendChild(label);
          if(entry.note){const note=document.createElement('div');note.className='sp-credits-note';setField(note,'note',index);applyCreditStyle(note,entry.styles?.note);section.appendChild(note);}list.appendChild(section);return;
        }
        const row=document.createElement('div');row.className='sp-credits-entry';
        const heading=document.createElement('div');heading.className='sp-credits-heading';heading.textContent=String(entry.heading||'');setField(heading,'heading',index);applyCreditStyle(heading,entry.styles?.heading);
        let url='';try{const u=new URL(String(entry.url||''));if(/^https?:$/.test(u.protocol))url=u.href;}catch(_){}
        const name=document.createElement(url?'a':'div');name.className='sp-credits-name';
        if(url){name.href=url;name.target='_blank';name.rel='noopener noreferrer';name.title='外部リンクを開く';}
        if(entry.logoUrl){const img=document.createElement('img');img.className='sp-credits-logo';img.src=String(entry.logoUrl);img.alt=String(entry.name||'');name.appendChild(img);}
        const nameText=document.createElement('span');nameText.className='sp-credits-name-text';nameText.textContent=String(entry.name||'');setField(nameText,'name',index);applyCreditStyle(nameText,entry.styles?.name);name.appendChild(nameText);
        if(url){const mark=document.createElement('span');mark.className='sp-credits-link-mark';mark.textContent=' ↗';name.appendChild(mark);}
        const note=document.createElement('div');note.className='sp-credits-note';note.textContent=String(entry.note||'');setField(note,'note',index);applyCreditStyle(note,entry.styles?.note);
        row.append(heading,name,note);list.appendChild(row);
      });
      const live=active&&this.host?.classList?.contains('live-edit-enabled');
      if(scene.text||live){const tx=document.createElement('div');tx.className='sp-text sp-credits-body';this._renderRichText(tx,scene);this._applyTextStyle(tx,presentation.text||{},false);tx.style.color='inherit';if(!presentation.text?.size||presentation.text.size==='auto'||presentation.text.size==='normal')tx.style.fontSize='inherit';tx.style.writingMode='horizontal-tb';applyCreditStyle(tx,m.bodyStyle);list.appendChild(tx);}
      if(scene.subText){const sub=document.createElement('div');sub.className='sp-subtext sp-credits-subtext';sub.textContent=String(scene.subText);applyCreditStyle(sub,m.subTextStyle);list.appendChild(sub);}
      if(endMode==='reveal'){
        const finalItem=Array.from(list.children).reverse().find(node=>!node.classList.contains('sp-credits-spacer')&&(node.textContent.trim()||node.querySelector('img')));
        finalItem?.classList.add('sp-credits-final-target');
      }
      viewport.appendChild(list);wrap.appendChild(viewport);
      if(roll){
        wrap.classList.add('is-preparing');
        let attempts=0,ready=false;
        const configureRoll=()=>{
          if(!wrap.isConnected||viewport.clientHeight<=0){if(++attempts<180)requestAnimationFrame(configureRoll);return;}
          if(wrap.classList.contains('is-static')||wrap.classList.contains('is-editing')||wrap.classList.contains('is-body-editing')){if(!ready&&++attempts<180)requestAnimationFrame(configureRoll);return;}
          const first=Array.from(list.children).find(n=>!n.classList.contains('sp-credits-spacer')&&(n.textContent.trim()||n.querySelector('img')));
          const last=Array.from(list.children).reverse().find(n=>!n.classList.contains('sp-credits-spacer')&&(n.textContent.trim()||n.querySelector('img')));
          const start=first?viewport.clientHeight-first.offsetTop:0;
          const value=Number(m.stopPosition),position=Number.isFinite(value)?Math.max(10,Math.min(90,value)):50;
          const end=m.endMode==='hold'&&last?Math.min(start,viewport.clientHeight*position/100-last.offsetTop-last.offsetHeight/2):-list.offsetHeight;
          // Resolve lengths before playback; no changing custom property inside keyframes.
          const animation=list.getAnimations?.().find(a=>['sp-credits-roll','sp-credits-roll-hold'].includes(a.animationName));
          if(animation?.effect?.setKeyframes){
            const frames=m.endMode==='hold'?[{transform:`translateY(${start}px)`,offset:0,easing:'linear'},{transform:`translateY(${start+(end-start)*.94}px)`,offset:.85,easing:'ease-out'},{transform:`translateY(${end}px)`,offset:1}]:[{transform:`translateY(${start}px)`},{transform:`translateY(${end}px)`}];
            animation.effect.setKeyframes(frames);
          }
          if(!ready){ready=true;wrap.classList.remove('is-preparing');}
        };
        requestAnimationFrame(configureRoll);
        viewport.addEventListener('click',()=>requestAnimationFrame(configureRoll));
        viewport.addEventListener('sceneplayer:reflow',configureRoll);
        list.querySelectorAll('img').forEach(img=>img.addEventListener('load',configureRoll,{once:true}));
        document.fonts?.ready.then(()=>{if(ready)configureRoll();});
      }
      const editing=()=>this.host?.classList?.contains('live-edit-enabled');
      let down=null,dragged=false,completed=false;
      viewport.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};dragged=false;e.stopPropagation();});
      viewport.addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>12)dragged=true;e.stopPropagation();});
      ['pointerup','touchstart','touchmove','touchend'].forEach(type=>viewport.addEventListener(type,e=>e.stopPropagation()));
      viewport.addEventListener('click',e=>{
        if(editing()){if(roll){const isStatic=wrap.classList.toggle('is-static');wrap.classList.toggle('is-paused',isStatic);}e.preventDefault();e.stopPropagation();return;}
        if(dragged){e.preventDefault();e.stopPropagation();return;}
        // Links open in one tap, including a held final entry; other taps reveal the list.
        if(e.target.closest('a')){e.stopPropagation();return;}
        if(roll){
          const isStatic=wrap.classList.contains('is-static');
          e.preventDefault();e.stopPropagation();
          if(!isStatic){wrap.classList.add('is-static','is-paused');}
          else{viewport.scrollTop=0;wrap.classList.remove('is-static','is-paused');if(completed){const animation=list.getAnimations?.()[0];if(animation){animation.currentTime=0;animation.play();}completed=false;}}
        }else if(e.target.closest('a'))e.stopPropagation();
      });
      if(roll)list.addEventListener('animationend',e=>{
        if(e.target!==list||!['sp-credits-roll','sp-credits-roll-hold'].includes(e.animationName))return;
        completed=true;
        if(endMode==='hold'){wrap.classList.add('is-held');return;}
        if(endMode==='reveal'){
          const finalItem=list.querySelector('.sp-credits-final-target');
          if(finalItem){
            const position=Number.isFinite(Number(m.stopPosition))?Math.max(10,Math.min(90,Number(m.stopPosition))):50;
            const targetY=viewport.clientHeight*position/100;
            const finalY=targetY-finalItem.offsetTop-finalItem.offsetHeight/2;
            wrap.style.setProperty('--credits-final-y',`${Math.round(finalY)}px`);
            wrap.classList.add('is-revealed');
            return;
          }
        }
        wrap.classList.add('is-complete');
      });
      return wrap;
    }

    _sceneNode(scene, active, age) {
      const article = document.createElement('article');
      article.className = `sp-scene sp-type-${scene.type}`;
      article.dataset.sceneId = scene.id;
      article.dataset.age = String(age);
      const sceneLanguage = scene.language || (this.document?.language && this.document.language !== 'mul' ? this.document.language : '');
      if (sceneLanguage) { article.lang = sceneLanguage; article.dataset.language = sceneLanguage; }
      article.dir = scene.direction || this.document?.direction || 'auto';
      article.classList.toggle('is-active', active);
      if (!active) article.classList.add('is-visible');

      const presentation = scene.presentation || {};
      this._attachFlowComments(article,presentation,active);
      article.dataset.sceneFlow=presentation.flow==='horizontal'?'horizontal':'vertical';
      article.dataset.writingMode=presentation.text?.writingMode==='vertical-rl'?'vertical-rl':'horizontal-tb';
      const requestedEffect = presentation.effect || 'auto';
      const effect = this._resolveSceneEffect(scene, requestedEffect);
      if (effect && /^[a-zA-Z0-9_-]+$/.test(effect)) article.dataset.effect = effect;
      const fxTiming = presentation.effectTiming || {};
      const fxDuration = Math.max(.08, Math.min(6, asNumber(fxTiming.duration, 0)));
      const fxDelay = this._effectDelayMs(scene) / 1000;
      if (fxDuration > 0) article.style.setProperty('--sp-effect-duration', `${fxDuration}s`);
      if (fxDelay > 0) {
        article.style.setProperty('--sp-effect-delay', `${fxDelay}s`);
        if (active) article.dataset.textEntrancePending = 'true';
      }
      if (requestedEffect === 'auto') article.dataset.autoTransition = 'true';
      if (presentation.view && /^[a-zA-Z0-9_-]+$/.test(presentation.view)) article.dataset.view = presentation.view;
      const entryMotion = presentation.entryMotion === 'still' ? 'still' : 'flow';
      article.dataset.entryMotion = entryMotion;
      if(String(presentation.frame?.type||'').startsWith('handdrawn-'))article.dataset.frameMotion=presentation.frame?.motion==='sync'?'sync':'separate';
      article.dataset.fit = this._resolveAutoFit(scene, presentation.text || {});

      if(this._hasCredits(presentation)){article.dataset.credits='on';article.appendChild(this._creditsNode(scene,presentation,active));return article;}

      if (presentation.view === 'web-qa') {
        article.classList.add('sp-web-qa-scene');const q=presentation.webQA||{},a=q.answer||{},qaIndex=(this.document?.scenes||[]).indexOf(scene);let kind=q.kind||'legacy-answer';
        let qScene=scene,qPresentation=presentation,qData=q;
        if(kind==='answer'&&q.qaId){for(let j=qaIndex-1;j>=0;j--){const cand=this.document?.scenes?.[j],cp=cand?.presentation||{},cq=cp.webQA||{};if(cp.view!=='web-qa')break;if(cq.qaId===q.qaId&&cq.kind==='question'){qScene=cand;qPresentation=cp;qData=cq;break;}}}
        const qu=qData.question||{},wrap=document.createElement('div');wrap.className='sp-web-qa-wrap';
        const makeQuestion=()=>{const qbox=document.createElement('section');qbox.className='sp-web-qa-question';const status=document.createElement('span');status.className='sp-web-qa-status';status.textContent=qu.status==='resolved'?'解決済み':'受付中';const qt=document.createElement('div');qt.className='sp-web-qa-title';qt.textContent=qu.title||'質問';const qb=document.createElement('div');qb.className='sp-web-qa-question-body';if(kind==='question'&&qScene===scene)qb.classList.add('is-question-scene-text');qb.textContent=qData.kind==='question'?String(qScene.text||''):String(qu.body||'');const qm=document.createElement('div');qm.className='sp-web-qa-question-meta';const qav=document.createElement('span');qav.className='sp-web-qa-icon sp-web-qa-question-icon';const qsrc=ahakoAvatarSrc(qu.iconPreset);if(qsrc){const qi=document.createElement('img');qi.src=qsrc;qi.alt='';qav.appendChild(qi);}else qav.textContent=String(qu.name||'質').trim().slice(0,1)||'質';const qname=document.createElement('span');qname.textContent=qu.name||'質問者';qm.append(qav,qname);qbox.append(status,qt,qb,qm);return qbox;};
        const makeAnswer=()=>{const ans=document.createElement('section');ans.className='sp-web-qa-answer';if(a.best)ans.classList.add('is-best');const head=document.createElement('div');head.className='sp-web-qa-answer-head';const av=document.createElement('div');av.className='sp-web-qa-icon';const src=ahakoAvatarSrc(a.iconPreset);if(src){const img=document.createElement('img');img.src=src;img.alt='';av.appendChild(img);}else av.textContent=String(a.name||'回').trim().slice(0,1)||'回';const who=document.createElement('strong');who.textContent=a.name||'回答者';const badge=document.createElement('span');badge.className='sp-web-qa-answer-label';badge.textContent=a.best?'🏆 ベストアンサー':'回答';head.append(av,who,badge);const tx=document.createElement('div');tx.className='sp-web-qa-answer-text';tx.textContent=a.deleted?'この回答は削除されました':String(scene.text||'');const meta=document.createElement('div');meta.className='sp-web-qa-meta';const tm=this._logTimeText(scene,presentation);meta.textContent=[Number(a.good)>0?'GOOD '+Number(a.good):'',tm].filter(Boolean).join(' · ');ans.append(head,tx,meta);return ans;};
        if(kind==='question'){wrap.appendChild(makeQuestion());}
        else if(kind==='answer'){if(a.best)wrap.appendChild(makeQuestion());wrap.appendChild(makeAnswer());}
        else{const qaPrev=qaIndex>0?this.document.scenes[qaIndex-1]:null,qaFirst=!qaPrev||qaPrev?.presentation?.view!=='web-qa';if(qaFirst)wrap.appendChild(makeQuestion());wrap.appendChild(makeAnswer());}
        article.appendChild(wrap);article.dataset.view='web-qa';return article;
      }

      if (presentation.view === 'web-sns') {
        article.classList.add('sp-web-sns-scene');const m=presentation.webSNS||{},row=document.createElement('div');row.className='sp-web-sns-row';
        const profileUrl=(()=>{try{const u=new URL(String(m.profileUrl||''),location.href);return /^https?:$/.test(u.protocol)?u.href:'';}catch(_){return '';}})();
        const avatar=document.createElement(profileUrl?'a':'div');avatar.className='sp-web-sns-avatar';if(profileUrl){avatar.href=profileUrl;avatar.target='_blank';avatar.rel='noopener noreferrer';avatar.title='外部プロフィールを開く';avatar.addEventListener('click',e=>{e.stopPropagation();if(!window.confirm('外部プロフィールを開きます。'))e.preventDefault();});}
        const src=m.icon||ahakoAvatarSrc(m.iconPreset);if(src){const img=document.createElement('img');img.src=src;img.alt='';avatar.appendChild(img);}else avatar.textContent=String(m.name||'ユ').trim().slice(0,1)||'ユ';
        const content=document.createElement('div');content.className='sp-web-sns-content';const head=document.createElement('div');head.className='sp-web-sns-head';
        const identity=document.createElement(profileUrl?'a':'span');identity.className='sp-web-sns-identity';if(profileUrl){identity.href=profileUrl;identity.target='_blank';identity.rel='noopener noreferrer';identity.title='外部プロフィールを開く';identity.addEventListener('click',e=>{e.stopPropagation();if(!window.confirm('外部プロフィールを開きます。'))e.preventDefault();});}
        const nm=document.createElement('strong');nm.textContent=m.name||'ユーザー';const hd=document.createElement('span');hd.className='sp-web-sns-handle';hd.textContent=m.handle||'@user';identity.append(nm,hd);head.appendChild(identity);
        const tm=this._logTimeText(scene,presentation);if(tm){const time=document.createElement('span');time.className='sp-web-sns-time';time.textContent=tm;head.appendChild(time);}
        const tx=document.createElement('div');tx.className='sp-web-sns-text sp-message-original';tx.textContent=m.deleted?'この投稿は削除されました':String(scene.text||'');
        const metrics=document.createElement('div');metrics.className='sp-web-sns-metrics';const likes=Math.max(0,Number(m.likes)||0),reposts=Math.max(0,Number(m.reposts)||0),replies=Math.max(0,Number(m.replies)||0);metrics.innerHTML=`<span>♡ ${likes}</span><span>↻ ${reposts}</span><span>💬 ${replies}</span>`;
        content.append(head,tx,metrics);row.append(avatar,content);article.appendChild(row);article.dataset.view='web-sns';return article;
      }

      if (presentation.view === 'web-notification') {
        article.classList.add('sp-web-notification-scene');const m=presentation.webNotification||{},card=document.createElement('div');card.className='sp-web-notification-card';
        const icon=document.createElement('div');icon.className='sp-web-notification-icon';const iconSrc=m.icon||ahakoAvatarSrc(m.iconPreset);if(iconSrc){const img=document.createElement('img');img.src=iconSrc;img.alt='';icon.appendChild(img);}else icon.textContent=({social:'💬',mail:'✉',system:'⚙',message:'●',other:'🔔'})[m.kind]||'🔔';
        const content=document.createElement('div');content.className='sp-web-notification-content';
        const head=document.createElement('div');head.className='sp-web-notification-head';const source=document.createElement('strong');source.textContent=m.source||'通知';head.appendChild(source);const tm=this._logTimeText(scene,presentation);if(tm){const time=document.createElement('span');time.className='sp-web-notification-time';time.textContent=tm;head.appendChild(time);}
        const title=document.createElement('div');title.className='sp-web-notification-title';title.textContent=m.title||'お知らせ';
        const tx=document.createElement('div');tx.className='sp-web-notification-text sp-message-original';tx.textContent=String(scene.text||'');
        content.append(head,title,tx);card.append(icon,content);article.appendChild(card);article.dataset.view='web-notification';return article;
      }

      if (presentation.view === 'web-mail') {
        article.classList.add('sp-web-mail-scene');const m=presentation.webMail||{},wrap=document.createElement('div');
        wrap.className='sp-web-mail-card'+(m.folder==='draft'?' is-open':'');
        const summary=document.createElement('button');summary.type='button';summary.className='sp-web-mail-summary';
        const sav=document.createElement('span');sav.className='sp-web-mail-summary-avatar';const src=m.icon||ahakoAvatarSrc(m.iconPreset);if(src){const img=document.createElement('img');img.src=src;img.alt='';sav.appendChild(img);}else sav.textContent=String(m.senderName||'差').trim().slice(0,1)||'差';
        const smain=document.createElement('span');smain.className='sp-web-mail-summary-main';const swho=document.createElement('strong');swho.textContent=(m.folder==='sent'||m.folder==='draft')?(`To: ${String(m.to||'宛先未設定')}`):(m.senderName||'差出人');const ssub=document.createElement('span');ssub.textContent=m.subject||'件名なし';smain.append(swho,ssub);
        const smeta=document.createElement('span');smeta.className='sp-web-mail-summary-meta';const tm=this._logTimeText(scene,presentation);if(m.attachmentName){const clip=document.createElement('span');clip.textContent='📎';smeta.appendChild(clip);}const sstar=document.createElement('span');sstar.className='sp-web-mail-star';sstar.textContent=m.starred?'★':'☆';if(m.starred)sstar.style.color='#e5b20a';smeta.appendChild(sstar);if(tm){const stime=document.createElement('span');stime.textContent=tm;smeta.appendChild(stime);}summary.append(sav,smain,smeta);
        const detail=document.createElement('div');detail.className='sp-web-mail-detail';
        const top=document.createElement('div');top.className='sp-web-mail-top';const folder=document.createElement('span');folder.className='sp-web-mail-folder';folder.textContent=({inbox:'受信',sent:'送信済み',draft:'下書き',spam:'迷惑メール'})[m.folder]||'受信';const star=document.createElement('span');star.className='sp-web-mail-star';star.textContent=m.starred?'★':'☆';if(m.starred)star.style.color='#e5b20a';const time=document.createElement('span');time.className='sp-web-mail-time';time.textContent=tm||'';top.append(folder,star,time);
        const subject=document.createElement('div');subject.className='sp-web-mail-subject';subject.textContent=m.subject||'件名なし';
        const identity=document.createElement('div');identity.className='sp-web-mail-identity';const av=document.createElement('span');av.className='sp-web-mail-avatar';if(src){const img=document.createElement('img');img.src=src;img.alt='';av.appendChild(img);}else av.textContent=String(m.senderName||'差').trim().slice(0,1)||'差';const who=document.createElement('div');who.className='sp-web-mail-who';const name=document.createElement('strong');name.textContent=m.senderName||'差出人';const addr=document.createElement('span');addr.textContent=m.senderAddress||'';who.append(name,addr);identity.append(av,who);
        const routes=document.createElement('div');routes.className='sp-web-mail-routes';const to=String(m.to||'').trim(),cc=String(m.cc||'').trim();if(to){const x=document.createElement('div');x.textContent='To: '+to;routes.appendChild(x);}if(cc){const x=document.createElement('div');x.textContent='CC: '+cc;routes.appendChild(x);}
        const tx=document.createElement('div');tx.className='sp-web-mail-text sp-message-original';tx.textContent=String(scene.text||'');
        detail.append(top,subject,identity,routes,tx);if(m.attachmentName){const att=document.createElement('div');att.className='sp-web-mail-attachment';att.textContent='📎 '+String(m.attachmentName);detail.appendChild(att);}wrap.append(summary,detail);article.appendChild(wrap);article.dataset.view='web-mail';
        const toggle=e=>{e.preventDefault();e.stopPropagation();wrap.classList.toggle('is-open');};summary.addEventListener('pointerdown',e=>e.stopPropagation());summary.addEventListener('click',toggle);return article;
      }

      if (presentation.view === 'web-review' && (scene.text || scene.subText)) {
        article.classList.add('sp-web-review-scene');const r=presentation.webReview||{};const row=document.createElement('div');row.className='sp-web-review-row';
        const icon=document.createElement('div');icon.className='sp-web-review-icon';if(r.icon||ahakoAvatarSrc(r.iconPreset)){const img=document.createElement('img');img.src=ahakoAvatarSrc(r.iconPreset)||r.icon;img.alt='';icon.appendChild(img);}else icon.textContent=String(r.name||'ゲ').trim().slice(0,1)||'ゲ';
        const body=document.createElement('div');body.className='sp-web-review-body';const head=document.createElement('div');head.className='sp-web-review-head';const name=document.createElement('span');name.className='sp-web-review-name';name.textContent=r.name||scene.subText||'ゲスト';head.appendChild(name);
        if(r.verified){const v=document.createElement('span');v.className='sp-web-review-verified';v.textContent='確認済み';head.appendChild(v);}const stars=document.createElement('div');stars.className='sp-web-review-stars';const rating=Math.max(1,Math.min(5,Number(r.rating)||5));stars.textContent='★'.repeat(rating)+'☆'.repeat(5-rating);
        const tx=document.createElement('div');tx.className='sp-web-review-text';tx.textContent=String(scene.text||'');const meta=document.createElement('div');meta.className='sp-web-review-meta';const tm=this._logTimeText(scene,presentation);if(tm)meta.textContent=tm;body.append(head,stars,tx,meta);row.append(icon,body);article.appendChild(row);article.dataset.view='web-review';return article;
      }

      if (presentation.view === 'web-comment' && (scene.text || scene.subText)) {
        article.classList.add('sp-web-comment-scene');
        const c=presentation.webComment||{};
        const row=document.createElement('div');row.className='sp-web-comment-row'+(c.replyTo?' is-reply':'');
        const icon=document.createElement('div');icon.className='sp-web-comment-icon';
        if(c.icon||ahakoAvatarSrc(c.iconPreset)){const img=document.createElement('img');img.src=c.icon||ahakoAvatarSrc(c.iconPreset);img.alt='';icon.appendChild(img);}else if(c.iconPreset){icon.classList.add('sp-comment-preset','is-'+String(c.iconPreset).replace(/[^a-z0-9_-]/gi,''));icon.textContent={moon:'☾',star:'✦',coffee:'●',cat:'⌁',book:'▤',leaf:'◆',night:'●',plain:'●'}[c.iconPreset]||'●';}else icon.textContent=c.iconText||'●';
        const body=document.createElement('div');body.className='sp-web-comment-body';
        const name=document.createElement('div');name.className='sp-web-comment-name';name.textContent=c.name||scene.subText||'名無しさん';body.appendChild(name);
        const text=document.createElement('div');text.className='sp-web-comment-text sp-message-original';text.textContent=String(scene.text||'');body.appendChild(text);
        const state=this._messageStateInfo(scene,presentation);
        if(state.mode==='deleted'){const deleted=document.createElement('div');deleted.className='sp-web-comment-text sp-message-state-text';deleted.textContent='このコメントは削除されました';const isDeleted=this._messageStateDeleted(scene,presentation);deleted.hidden=!isDeleted;text.hidden=isDeleted;row.dataset.messageStateKey=this._messageStateKey(scene);body.appendChild(deleted);this._scheduleMessageState(scene,presentation);}
        const meta=document.createElement('div');meta.className='sp-web-comment-meta';
        const tm=this._logTimeText(scene,presentation);if(tm){const t=document.createElement('span');t.textContent=tm;meta.appendChild(t);}
        const likes=document.createElement('span');likes.textContent=`♡ ${this._commentReactionValue(presentation)}`;meta.appendChild(likes);this._startCommentReactionCounter(likes,presentation);
        if(c.replyTo){const rep=document.createElement('span');rep.className='sp-web-comment-reply-label';rep.textContent='返信';meta.appendChild(rep);}
        body.appendChild(meta);row.append(icon,body);article.appendChild(row);
        article.dataset.view='web-comment';
        return article;
      }

      if (presentation.view === 'web-board' && (scene.text || scene.subText)) {
        article.classList.add('sp-web-board-scene');
        const meta = presentation.webBoard || {};
        const post = document.createElement('div'); post.className = 'sp-web-board-post';
        const head = document.createElement('div'); head.className = 'sp-web-board-head';
        const no = meta.number !== undefined && meta.number !== '' ? String(meta.number) : '';
        const name = String(meta.name || scene.subText || '名無しさん');
        const date = this._logTimeText(scene,presentation);
        const uid = String(meta.userId || '');
        const email = String(meta.email || '');
        if(no){ const el=document.createElement('span');el.className='sp-web-board-no';el.textContent=no;head.appendChild(el); }
        const nm=document.createElement('span');nm.className='sp-web-board-name';nm.textContent='名前：'+name;head.appendChild(nm);
        if(email){const el=document.createElement('span');el.className='sp-web-board-email';el.textContent='['+email+']';head.appendChild(el);}
        if(date){const el=document.createElement('span');el.className='sp-web-board-date';el.textContent=date;head.appendChild(el);}
        if(uid){const el=document.createElement('span');el.className='sp-web-board-id';el.textContent='ID:'+uid;head.appendChild(el);}
        post.appendChild(head);
        if(meta.replyTo){const reply=document.createElement('div');reply.className='sp-web-board-reply';reply.textContent=this._boardReplyLabel(meta);reply.tabIndex=0;reply.setAttribute('role','button');this._bindBoardAnchor(reply,scene,meta);post.appendChild(reply);}
        if(typeof scene.text==='string' && scene.text.length){const text=document.createElement('div');text.className='sp-text sp-web-board-text sp-message-original';this._renderRichText(text,scene);this._applyTextStyle(text,presentation.text||{},false);post.appendChild(text);}
        const boardState=this._messageStateInfo(scene,presentation);
        if(boardState.mode==='deleted'){const deleted=document.createElement('div');deleted.className='sp-web-board-text sp-message-state-text';deleted.textContent='この書き込みは削除されました';const isDeleted=this._messageStateDeleted(scene,presentation);deleted.hidden=!isDeleted;const original=post.querySelector('.sp-message-original');if(original)original.hidden=isDeleted;post.dataset.messageStateKey=this._messageStateKey(scene);post.appendChild(deleted);this._scheduleMessageState(scene,presentation);}
        article.appendChild(post);
      } else if (presentation.view === 'chat' && (scene.text || scene.subText)) {
        article.classList.add('sp-chat-scene');
        const align = presentation.text?.align === 'right' ? 'right' : 'left';
        article.dataset.chatSide = align;
        const row = document.createElement('div');
        row.className = 'sp-chat-row';

        const icon = document.createElement('div');
        icon.className = 'sp-chat-icon';
        const iconSrc = this._chatIconSource(presentation);
        if (iconSrc) {
          const img = this._chatIconImage(iconSrc);
          icon.appendChild(img);
        } else {
          icon.textContent = presentation.chat?.iconText || '●';
        }

        const body = document.createElement('div');
        body.className = 'sp-chat-body';
        if (typeof scene.subText === 'string' && scene.subText.length) {
          const speaker = document.createElement('div');
          speaker.className = 'sp-chat-speaker sp-subtext';
          speaker.textContent = scene.subText;
          this._applyTextStyle(speaker, presentation.subText || {}, true);
          body.appendChild(speaker);
        }
        let bubbleLine=null;
        if (typeof scene.text === 'string' && scene.text.length) {
          bubbleLine=document.createElement('div');bubbleLine.className='sp-chat-bubble-line';
          const bubble = document.createElement('div');
          bubble.className = 'sp-chat-bubble';
          if (presentation.chat?.bubbleColor) bubble.style.background = presentation.chat.bubbleColor;
          const text = document.createElement('div');
          text.className = 'sp-text sp-message-original';
          this._renderRichText(text, scene, chatDisplayText(scene.text));
          this._applyTextStyle(text, presentation.text || {}, false);
          if (presentation.chat?.bubbleTextColor) text.style.setProperty('color', String(presentation.chat.bubbleTextColor), 'important');
          bubble.appendChild(text);
          bubbleLine.appendChild(bubble);
        }
        const chatState=this._messageStateInfo(scene,presentation);
        const chatIsDeleted=chatState.mode==='deleted'&&this._messageStateDeleted(scene,presentation);
        icon.classList.add('sp-chat-message-visual');
        if(bubbleLine)bubbleLine.classList.add('sp-chat-message-visual');
        const speakerNode=body.querySelector('.sp-chat-speaker');
        if(speakerNode)speakerNode.classList.add('sp-chat-message-visual');
        const chatTime=this._chatTimeParts(scene,presentation);
        if(chatTime.time){
          const meta=document.createElement('div');meta.className='sp-chat-meta';
          if(align==='right' && this._chatReadMode(scene,presentation)!=='none'){const group=this._chatReadGroupInfo(scene,presentation);const read=document.createElement('span');read.className='sp-chat-read';read.dataset.chatReadGroup=group.key;if(!this._chatReadVisible(scene,presentation))read.classList.add('is-pending');read.textContent='既読';meta.appendChild(read);if(group.end===scene)this._scheduleChatRead(scene,presentation);}
          const time=document.createElement('span');time.className='sp-chat-time';time.textContent=chatTime.time;meta.appendChild(time);
          if(bubbleLine)bubbleLine.appendChild(meta);else{meta.classList.add('sp-chat-message-visual');body.appendChild(meta);}
        }
        if(bubbleLine)body.appendChild(bubbleLine);
        if(chatState.mode==='deleted'){
          const deleted=document.createElement('div');
          deleted.className='sp-message-state-text sp-chat-cancelled-message';
          deleted.textContent='メッセージの送信を取り消しました';
          deleted.hidden=!chatIsDeleted;
          deleted.style.cssText='font-size:12px;line-height:1.5;color:rgba(120,120,120,.78);font-weight:400;text-align:center;white-space:nowrap;padding:6px 10px;';
          body.appendChild(deleted);
          row.dataset.messageStateKey=this._messageStateKey(scene);
          if(chatIsDeleted)row.querySelectorAll('.sp-chat-message-visual').forEach(el=>{el.hidden=true;el.style.setProperty('display','none','important');});
          this._scheduleMessageState(scene,presentation);
        }
        if(chatIsDeleted){
          body.querySelectorAll('.sp-chat-message-visual').forEach(el=>el.remove());
          if(bubbleLine?.isConnected===false)bubbleLine.remove();
          row.append(body);
        }else{
          row.append(icon, body);
        }
        const dateSeparator=this._chatDateSeparator(scene,presentation);
        if(dateSeparator){const sep=document.createElement('div');sep.className='sp-chat-date-separator';const label=document.createElement('span');label.textContent=dateSeparator;sep.appendChild(label);article.appendChild(sep);}
        article.appendChild(row);
      } else {
        if (typeof scene.text === 'string' && scene.text.length) {
          const text = document.createElement('div');
          text.className = 'sp-text';
          this._renderRichText(text, scene);
          this._applyTextStyle(text, presentation.text || {}, false);
          if(String(presentation.frame?.type||'').startsWith('handdrawn-')){
            const frame=document.createElement('div');
            frame.className='sp-handdrawn-frame';frame.dataset.frameType=presentation.frame.type;
            frame.dataset.writingMode=presentation.text?.writingMode==='vertical-rl'?'vertical-rl':'horizontal-tb';
            const align=['left','right'].includes(presentation.text?.align)?presentation.text.align:'center';
            frame.dataset.frameAlign=align;
            const inkColor=String(presentation.text?.color||'').trim().toLowerCase();
            if(!inkColor||inkColor==='white'||inkColor==='#fff'||inkColor==='#ffffff')text.style.color='#171512';
            frame.appendChild(text);
            article.appendChild(frame);
            article.dataset.frame=presentation.frame.type;
            this._mountHanddrawnFrame(frame,scene,presentation);
          }else article.appendChild(text);
        }

        if (typeof scene.subText === 'string' && scene.subText.length) {
          const sub = document.createElement('div');
          sub.className = 'sp-subtext';
          this._appendIOSPresentationSafeText(sub, scene.subText);
          this._applyTextStyle(sub, presentation.subText || {}, true);
          article.appendChild(sub);
        }
      }

      this._appendSceneImage(article, scene, presentation);

      if (scene.type === 'sound' && !scene.text && !scene.subText) {
        const mark = document.createElement('span');
        mark.className = 'sp-sound-mark';
        mark.setAttribute('aria-label', 'Sound scene');
        mark.textContent = '♪';
        article.appendChild(mark);
      }

      return article;
    }

    _resolveAutoFit(scene, textStyle = {}) {
      // Explicit pixel/token sizes are an author override. Auto Fit only owns the default size.
      if (textStyle && textStyle.size && textStyle.size !== 'auto') return 'manual';
      const text = String(scene?.text || '');
      const chars = Array.from(text).length;
      const lines = text ? text.split('\n').length : 0;
      const verticalFrame=textStyle?.writingMode==='vertical-rl' && String(scene?.presentation?.frame?.type||'').startsWith('handdrawn-');
      if(verticalFrame){
        if(chars>=74 || lines>=8)return 'tight';
        if(chars>=44 || lines>=6)return 'compact';
        if(chars>=30 || lines>=4)return 'medium';
        if(chars>=22 || lines>=3)return 'soft';
      }
      // Preserve v0.1's useful behavior: multi-line/list blocks shrink before they overflow.
      if (lines >= 8 || chars >= 190) return 'tight';
      if (lines >= 6 || chars >= 145) return 'compact';
      if (lines >= 4 || chars >= 105) return 'medium';
      // A smaller viewport-safe tier for dense 3-line prose.
      if (lines >= 3 && chars >= 78) return 'soft';
      return 'normal';
    }

    _resolveSceneEffect(scene, requested) {
      if(requested==='ring')requested='fade';
      if (requested && requested !== 'auto') return requested;

      // "Auto" is the product default, not an effect lottery.
      // Type, punctuation and text length must never change glyph geometry
      // during the default entrance. True Jump Landing owns the movement;
      // Auto only adds a quiet opacity reveal.
      return 'fadeRise';
    }

    _syncVerticalTextHeight(node) {
      const chars = Math.max(4, Math.min(22, Number(node.dataset.verticalMaxChars) || 4));
      const screenHeight = Math.max(1, this.host.clientHeight || global.innerHeight) * .52;
      node.style.setProperty('--sp-vertical-screen-height', `${screenHeight}px`);
      node.style.setProperty('--sp-vertical-content-height', `${chars * 1.15}em`);
      node.style.height = `min(${screenHeight}px, ${chars * 1.15}em)`;
    }

    _applyTextStyle(node, style, isSubText) {
      if (!style || typeof style !== 'object') style = {};
      if (style.color) node.style.color = String(style.color);
      const outlineWidth=Math.max(0,Math.min(12,Number(style.outlineWidth)||0));
      if(outlineWidth>0){
        const darkTheme=this.host.dataset.theme==='dark'||(this.host.dataset.theme==='cinema'&&this.host.dataset.cinemaTone==='dark');
        const outlineColor=String(style.outlineColor||(darkTheme?'#000000':'#FFFFFF'));
        node.style.webkitTextStroke=`${outlineWidth}px ${outlineColor}`;node.style.paintOrder='stroke fill';node.classList.add('sp-text-outline');
      }else{node.style.webkitTextStroke='';node.style.paintOrder='';node.classList.remove('sp-text-outline');}
      if (Number.isFinite(Number(style.fontWeight))) node.style.fontWeight = String(Math.max(100, Math.min(900, Math.round(Number(style.fontWeight) / 100) * 100)));
      if (style.fontStyle === 'italic') node.style.fontStyle = 'italic';
      if (Number.isFinite(Number(style.angle)) && Math.abs(Number(style.angle)) > 0.01) {
        node.style.rotate = `${Math.max(-180,Math.min(180,Number(style.angle)))}deg`;
        // Keep the rotation pivot stable while entrance effects are running.
        // Some effects used to change transform-origin (e.g. scream/stretch),
        // which made angled text visibly jump when the animation finished.
        node.style.transformOrigin = '50% 50%';
      } else {
        node.style.rotate = '';
        node.style.transformOrigin = '';
      }
      // Reflection is independent from entrance-effect transforms and text angle.
      // Use the individual scale property so effect animations can keep owning transform.
      if (style.flip === 'horizontal') node.style.scale = '-1 1';
      else if (style.flip === 'vertical') node.style.scale = '1 -1';
      else if (style.flip === 'both') node.style.scale = '-1 -1';
      else node.style.scale = '';
      const shadows={
        none:'none',
        soft:'0 1px 4px rgba(0,0,0,.48)',
        strong:'0 2px 4px rgba(0,0,0,.86), 0 0 12px rgba(0,0,0,.48)'
      };
      if (style.shadow && shadows[style.shadow]) node.style.textShadow=shadows[style.shadow];
      // Optional visual-only text shaping. Legacy layout and effect transform stay intact.
      // A paused, additive transform preserves the entrance animation's own transform.
      // It has no running clock or per-frame JavaScript callback.
      if(node._spTextSkewAnimation){node._spTextSkewAnimation.cancel();delete node._spTextSkewAnimation;}
      if(node.dataset.spTextSkewFallback==='true'){node.style.removeProperty('transform');delete node.dataset.spTextSkewFallback;}
      node.style.removeProperty('--sp-author-skew');
      const shape=style.textShape;
      if(shape && typeof shape==='object'){
        const bounded=(v,d,min,max)=>typeof v==='number'&&Number.isFinite(v)?Math.max(min,Math.min(max,v)):d;
        const sx=bounded(shape.scaleX,100,25,250)/100,sy=bounded(shape.scaleY,100,25,250)/100;
        const skew=bounded(shape.skew,0,-45,45);
        if(skew!==0){
          const transform=`skewX(${skew}deg)`;
          node.style.setProperty('--sp-author-skew',transform);
          try{
            if(typeof node.animate!=='function'||typeof KeyframeEffect==='undefined'||!('composite' in KeyframeEffect.prototype))throw new Error('Additive transforms unavailable');
            const animation=node.animate([{transform},{transform}],{duration:1,fill:'both',composite:'add'});
            if(animation.effect.composite!=='add'){animation.cancel();throw new Error('Additive transforms unavailable');}
            animation.pause();animation.currentTime=0;node._spTextSkewAnimation=animation;
          }catch{node.style.transform=transform;node.dataset.spTextSkewFallback='true';}
        }
        if(sx!==1||sy!==1){
          const fx=style.flip==='horizontal'||style.flip==='both'?-1:1;
          const fy=style.flip==='vertical'||style.flip==='both'?-1:1;
          node.style.scale=`${fx*sx} ${fy*sy}`;
        }
        const outer=bounded(shape.outerWidth,0,0,8),depth=bounded(shape.depth,0,0,12);
        const color=(v,d)=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:d;
        if(outer||depth){
          const parts=[];
          if(outer){const radius=outlineWidth/2+outer,c=color(shape.outerColor,'#000000');
            for(let ring=1;ring<=3;ring++){const count=ring===3?32:16;for(let i=0;i<count;i++){const a=i*Math.PI*2/count,r=radius*ring/3;parts.push(`${(Math.cos(a)*r).toFixed(2)}px ${(Math.sin(a)*r).toFixed(2)}px 0 ${c}`);}}}
          for(let i=1;i<=Math.ceil(depth);i++){const d=Math.min(i,depth);parts.push(`${d}px ${d}px 0 ${color(shape.depthColor,'#555555')}`);}
          if(style.shadow&&shadows[style.shadow]&&style.shadow!=='none')parts.push(shadows[style.shadow]);
          node.style.textShadow=parts.join(', ');
        }
      }


      const family = style.fontFamily || this.document?.appearance?.typography?.fontFamily || 'serif';
      const families = {
        serif: 'var(--sp-font-serif)',
        sans: 'var(--sp-font-sans)',
        mono: 'var(--sp-font-mono)'
      };
      node.style.fontFamily = families[family] || families.serif;

      const size = style.size;
      // Flag auto/normal sizes so landscape immersion can tune only defaults;
      // explicit author-selected sizes remain untouched.
      node.dataset.spSizeMode = size == null || size === '' || size === 'auto' || size === 'normal' ? 'auto' : 'fixed';
      const landscapeSizes = isSubText
        ? { small: 9, normal: 11, large: 13, xl: 15 }
        : { small:16, normal:19, large:24, xl:30, xxl:40, fullscreen:54, giant:72, breakout:132 };
      const landscapeSize = typeof size === 'number' && Number.isFinite(size) && size > 0
        ? size * .75 : (landscapeSizes[size] || (isSubText ? 11 : 19));
      node.style.setProperty('--sp-landscape-font', `${landscapeSize}px`);
      const tokenSizes = isSubText
        ? { small: '11px', normal: '14px', large: '17px', xl: '20px' }
        : { small: 'clamp(17px,3.8cqw,24px)', normal: 'clamp(21px,4.8cqw,34px)', large: 'clamp(26px,5.8cqw,42px)', xl: 'clamp(32px,7cqw,54px)', xxl:'clamp(42px,10cqw,72px)', fullscreen:'clamp(58px,15cqw,108px)', giant:'clamp(78px,21cqw,150px)', breakout:'clamp(150px,42cqw,320px)' };
      if (typeof size === 'number' && Number.isFinite(size) && size > 0) node.style.fontSize = `${size}px`;
      else if (typeof size === 'string' && size !== 'auto' && tokenSizes[size]) node.style.fontSize = tokenSizes[size];

      // Breakout deliberately ignores the normal readable-text box. It may exceed the viewport.
      if (!isSubText && size === 'breakout') {
        node.dataset.textBreakout = 'true';
        node.style.width = 'max-content';
        node.style.maxWidth = 'none';
        node.style.whiteSpace = 'nowrap';
        node.style.overflow = 'visible';
        node.style.overflowWrap = 'normal';
      } else {
        delete node.dataset.textBreakout;
        node.style.width = '';
        node.style.maxWidth = '';
        node.style.whiteSpace = style.wrap === 'nowrap' ? 'nowrap' : '';
        node.style.overflow = '';
        node.style.overflowWrap = style.wrap === 'nowrap' ? 'normal' : '';
      }

      if (style.wrap === 'nowrap') {
        node.style.whiteSpace = 'nowrap';
        node.style.overflowWrap = 'normal';
      }
      if (Number.isFinite(Number(style.lineHeight))) node.style.lineHeight = String(Math.max(1, Math.min(3, Number(style.lineHeight))));
      if (Number.isFinite(Number(style.letterSpacing))) node.style.letterSpacing = `${Math.max(-0.2, Math.min(0.5, Number(style.letterSpacing)))}em`;
      if (Number.isFinite(Number(style.opacity))) node.style.opacity = String(Math.max(0.1, Math.min(1, Number(style.opacity))));
      if (style.writingMode === 'vertical-rl') {
        const lines=String(node.textContent||'').split('\n');
        const longest=Math.max(1,...lines.map(line=>Array.from(line).length));
        node.dataset.writingMode='vertical-rl';
        node.style.writingMode='vertical-rl';
        node.style.textOrientation='mixed';
        node.dataset.verticalMaxChars=String(longest+1);
        this._syncVerticalTextHeight(node);
        node.style.textAlign='start';
        const blockAlign=style.align==='left'||style.align==='right'?style.align:'center';
        node.dataset.verticalBlockAlign=blockAlign;
        node.style.marginLeft=blockAlign==='left'?'0':'auto';
        node.style.marginRight=blockAlign==='right'?'0':'auto';
      } else {
        delete node.dataset.writingMode;
        node.style.writingMode='';
        node.style.textOrientation='';
        node.style.height='';
        delete node.dataset.verticalBlockAlign;
        delete node.dataset.verticalMaxChars;
        node.style.marginLeft='';
        node.style.marginRight='';
      }
      if (size !== 'breakout' && style.writingMode !== 'vertical-rl' && Number.isFinite(Number(style.sideMargin)) && Number(style.sideMargin) > 0) {
        const margin=Math.max(0,Math.min(40,Number(style.sideMargin)));
        node.style.width=`calc(100% - ${margin*2}%)`;
        node.style.maxWidth=`calc(100% - ${margin*2}%)`;
        node.style.marginLeft='auto';
        node.style.marginRight='auto';
      }
      if (style.writingMode !== 'vertical-rl' && (style.align === 'left' || style.align === 'center' || style.align === 'right')) node.style.textAlign = style.align;
    }

    _applyCorePresentation(scene) {
      const view = scene.presentation?.view || 'world';
      this.host.dataset.view = view;
    }

    _finishVisibleEntranceEffects() {
      if (!this.els?.scenes) return;
      this.els.scenes.querySelectorAll('.sp-scene.sp-fx-play').forEach((node) => {
        node.classList.remove('sp-fx-play');
        this._finishSyncedFrameEffect(node);
        const text = node.querySelector('.sp-text');
        if (text) {
          // Freeze immediately into the static post-effect appearance.
          text.style.animation = 'none';
          void text.offsetWidth;
          text.style.animation = '';
        }
      });
    }

    _playEntranceEffectOnce(article, scene) {
      if (!article || article.dataset.fxPlayed === 'true') return;
      article.dataset.fxPlayed = 'true';
      article.classList.remove('sp-fx-play');
      void article.offsetWidth;
      const syncFrame=scene?.presentation?.frame?.motion==='sync'?article.querySelector(':scope > .sp-handdrawn-frame'):null;
      const syncText=syncFrame?.querySelector(':scope > .sp-text');
      article.classList.add('sp-fx-play');
      // Transfer the entrance before the browser paints the frame on its own.
      if(syncText)this._syncFrameEntranceEffect(article,syncFrame,syncText);

      // Longest standard effect is fade/slow at ~1.25s.
      // Remove the trigger class afterwards so later layout changes cannot
      // restart the animation. Static effect character (whisper/tilt/loud)
      // is carried by data-effect rules and remains without animation.
      const timing=this.document?.scenes.find(s=>s.id===article.dataset?.sceneId)?.presentation?.effectTiming||{};
      const customDuration=Math.max(0,asNumber(timing.duration,0))*1000;
      const customDelay=this._effectDelayMs(scene);
      const cleanupAfter=Math.max(1380,customDelay+customDuration+140);
      this._presentationTimeout(() => {
        if (article.isConnected) article.classList.remove('sp-fx-play');
        this._finishSyncedFrameEffect(article);
      }, cleanupAfter);
    }

    _syncFrameEntranceEffect(article, frame, text) {
      if(!article||!frame||!text||article._spSyncedFrameEffect)return;
      const cssAnimations=(text.getAnimations?.()||[]).filter(animation=>animation?.effect&&typeof animation.animationName==='string');
      if(!cssAnimations.length)return;
      const spatial=new Set(['transform','translate','scale','rotate','opacity','filter','clipPath','clip-path','transformOrigin','transform-origin']);
      const state={text,frame,animations:[],restore:{},overrides:new Set()};
      const remember=(property)=>{
        if(state.restore[property])return;
        state.restore[property]={value:text.style.getPropertyValue(property),priority:text.style.getPropertyPriority(property)};
      };
      const setTextOverride=(property,value)=>{remember(property);text.style.setProperty(property,value,'important');state.overrides.add(property);};
      const timingKeys=new Set(['offset','easing','composite']);
      const pick=(keyframes,allow)=>keyframes.map(keyframe=>{
        const out={};
        for(const [property,value] of Object.entries(keyframe)){
          if(timingKeys.has(property)){out[property]=value;continue;}
          if(allow.has(property))out[property]=value;
        }
        return out;
      });
      for(const cssAnimation of cssAnimations){
        let keyframes,timing,currentTime,playbackRate;
        try{keyframes=cssAnimation.effect.getKeyframes();timing=cssAnimation.effect.getTiming();currentTime=cssAnimation.currentTime;playbackRate=cssAnimation.playbackRate;}catch{continue;}
        const hasSpatial=keyframes.some(keyframe=>Object.keys(keyframe).some(property=>spatial.has(property)));
        if(!hasSpatial)continue;
        const frameKeys=pick(keyframes,spatial);
        const textProperties=new Set(keyframes.flatMap(keyframe=>Object.keys(keyframe)).filter(property=>!spatial.has(property)&&!timingKeys.has(property)));
        const textKeys=pick(keyframes,textProperties);
        let frameAnimation;
        try{
          frameAnimation=frame.animate(frameKeys,timing);
          frameAnimation.playbackRate=playbackRate||1;
          if(Number.isFinite(Number(currentTime)))frameAnimation.currentTime=Number(currentTime);
          state.animations.push(frameAnimation);
        }catch{continue;}
        const hasTextProperties=textKeys.some(keyframe=>Object.keys(keyframe).some(property=>!timingKeys.has(property)));
        if(hasTextProperties){
          try{const textAnimation=text.animate(textKeys,timing);textAnimation.playbackRate=playbackRate||1;if(Number.isFinite(Number(currentTime)))textAnimation.currentTime=Number(currentTime);state.animations.push(textAnimation);}catch{}
        }
        try{cssAnimation.cancel();}catch{}
        for(const property of spatial){
          if(keyframes.some(keyframe=>Object.prototype.hasOwnProperty.call(keyframe,property))){
            if(property==='opacity')setTextOverride('opacity','1');
            else if(property==='filter')setTextOverride('filter','none');
            else if(property==='transform'){
              // Remove the old static entrance transform (e.g. tilt), but keep
              // the author's additive skew on the text, not on the frame.
              if(text._spTextSkewAnimation){remember('transform');text.style.setProperty('transform','none');state.overrides.add('transform');}
              else setTextOverride('transform',text.style.getPropertyValue('--sp-author-skew')||'none');
            }
            else if(property==='translate'||property==='scale'||property==='rotate')setTextOverride(property,'none');
            else if(property==='clipPath'||property==='clip-path')setTextOverride('clip-path','none');
          }
        }
      }
      if(state.animations.length){
        remember('animation');
        text.style.setProperty('animation','none','important');
        article._spSyncedFrameEffect=state;
      }
    }

    _finishSyncedFrameEffect(article) {
      const state=article?._spSyncedFrameEffect;
      if(!state)return;
      state.animations.forEach(animation=>{try{animation.cancel();}catch{}});
      for(const [property,previous] of Object.entries(state.restore)){
        if(previous.value)state.text.style.setProperty(property,previous.value,previous.priority);
        else state.text.style.removeProperty(property);
      }
      delete article._spSyncedFrameEffect;
    }

    _playTextEntryDirectionOnce(scene, article) {
      const direction=scene?.presentation?.text?.entryDirection;
      if(!direction||direction==='auto'||!article||article.dataset.textEntryDirectionPlayed==='true')return;
      const vector={top:[0,-1],bottom:[0,1],left:[-1,0],right:[1,0],'top-left':[-1,-1],'top-right':[1,-1],'bottom-left':[-1,1],'bottom-right':[1,1]}[direction];
      const text=article.querySelector(':scope > .sp-text')||article.querySelector('.sp-text');
      const frame=article.querySelector(':scope > .sp-handdrawn-frame');
      const motionTarget=scene?.presentation?.frame?.motion==='sync'&&frame?frame:text;
      if(!vector||!text||!motionTarget||typeof motionTarget.animate!=='function'||global.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;
      article.dataset.textEntryDirectionPlayed='true';
      const width=Math.max(1,this.host?.clientWidth||global.innerWidth||360),height=Math.max(1,this.host?.clientHeight||global.innerHeight||640);
      const dx=Math.round(Math.max(48,Math.min(240,width*.28))*vector[0]);
      const dy=Math.round(Math.max(48,Math.min(240,height*.18))*vector[1]);
      const timing=scene.presentation?.effectTiming||{};
      const duration=Math.max(180,Math.min(6000,(Number(timing.duration)||.8)*1000));
      const delay=this._effectDelayMs(scene);
      const animation=motionTarget.animate([{translate:`${dx}px ${dy}px`},{translate:'0px 0px'}],{duration,delay,easing:'cubic-bezier(.18,.72,.24,1)',fill:'both'});
      animation.onfinish=()=>{try{animation.cancel();}catch{}};
    }

    _playSceneImageEffectOnce(scene, article) {
      const image=scene?.presentation?.image;
      const object=article?.querySelector(':scope > .sp-scene-image .sp-scene-image-object')||article?.querySelector('.sp-scene-image-object');
      if(!image?.src||!object||object.dataset.imageEffectPlayed==='true'||typeof object.animate!=='function')return;
      let effect=image.entryEffect||'scene';
      if(effect==='scene')effect=scene?.presentation?.effect||'auto';
      if(effect==='typewriter')effect='fade';
      if(!effect||effect==='none'||global.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;
      if(effect==='ring')effect='fade';
      const motion={
        auto:[{opacity:0,filter:'blur(3px)',transform:'translateY(14px) scale(.985)'},{opacity:1,filter:'blur(0)',transform:'translateY(0) scale(1)'}],
        fade:[{opacity:0},{opacity:1}],rise:[{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'translateY(0)'}],
        left:[{opacity:0,transform:'translateX(-48px)'},{opacity:1,transform:'translateX(0)'}],right:[{opacity:0,transform:'translateX(48px)'},{opacity:1,transform:'translateX(0)'}],
        up:[{opacity:0,transform:'translateY(-40px)'},{opacity:1,transform:'translateY(0)'}],down:[{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'translateY(0)'}],
        pop:[{opacity:0,transform:'scale(.72)'},{opacity:1,transform:'scale(1.08)',offset:.68},{opacity:1,transform:'scale(1)'}],
        blur:[{opacity:0,filter:'blur(14px)',transform:'scale(1.03)'},{opacity:1,filter:'blur(0)',transform:'scale(1)'}],
        zoom:[{opacity:0,transform:'scale(1.22)'},{opacity:1,transform:'scale(1)'}],
        rotate:[{opacity:0,transform:'rotate(-12deg) scale(.84)'},{opacity:1,transform:'rotate(0) scale(1)'}],
        flash:[{opacity:0,filter:'brightness(3) blur(5px)'},{opacity:1,filter:'brightness(1) blur(0)'}]
      };
      const keyframes=motion[effect]||motion.auto;
      object.dataset.imageEffectPlayed='true';
      const timing=scene.presentation?.effectTiming||{};
      const duration=Math.max(180,Math.min(6000,(Number(timing.duration)||.8)*1000));
      const delay=this._effectDelayMs(scene);
      const animation=object.animate(keyframes,{duration,delay,easing:'cubic-bezier(.18,.72,.24,1)',fill:'both'});
      animation.onfinish=()=>{try{animation.cancel();}catch{}};
    }

    _activatePresentation(scene, article) {
      if (article.dataset.textEntrancePending) {
        this._presentationTimeout(() => {
          delete article.dataset.textEntrancePending;
        }, this._effectDelayMs(scene));
      }
      const presentation = scene.presentation || {};
      const textNode = article.querySelector('.sp-text');
      const typing = presentation.typing;

      // Reserve the balloon's final full-text size before typewriter removes
      // characters or entrance keyframes begin changing glyph geometry.
      const shouldType=!!(textNode && typing?.enabled && !scene.content?.length && typeof scene.text === 'string' && scene.text.length);
      if (shouldType) {
        this._startTyping(scene, textNode, typing);
      } else {
        const frame=article.querySelector(':scope > .sp-handdrawn-frame');
        if(frame&&(frame.dataset.writingMode!=='vertical-rl'||!frame._spFitHanddrawnFrame)){
          const previous={width:frame.style.width,height:frame.style.height};
          const finalWidth=frame.offsetWidth,finalHeight=frame.offsetHeight;
          if(finalWidth>0&&finalHeight>0){
            frame.style.width=`${finalWidth}px`;frame.style.height=`${finalHeight}px`;
            const timing=presentation.effectTiming||{};
            const holdMs=Math.max(1380,this._effectDelayMs(scene)+Math.max(0,Number(timing.duration)||.8)*1000+140);
            this._presentationTimeout(()=>{if(frame.isConnected){frame.style.width=previous.width;frame.style.height=previous.height;}},holdMs);
          }
        }
      }

      // Entrance effects belong to the moment the Scene first appears.
      // Never replay merely because the Scene remains in the visible stack
      // or because another Scene is revealed above/below it.
      this._playEntranceEffectOnce(article,scene);
      this._playSceneImageEffectOnce(scene, article);
      this._playTextEntryDirectionOnce(scene,article);

      const disappear = presentation.disappear;
      const after = asNumber(disappear?.after, 0);
      if (after > 0) {
        const fade = Math.max(100, asNumber(disappear?.fade, 700));
        const motion = ['up','down','left','right','up-left','up-right','down-left','down-right','shatter','explode'].includes(disappear?.motion) ? disappear.motion : 'stay';
        const scope=disappear?.scope==='visible'?'visible':'scene';
        const targets=scope==='visible'
          ? [...this.els.scenes.querySelectorAll('.sp-scene')].filter(node=>node.isConnected&&!node.classList.contains('is-disappeared'))
          : [article];
        targets.forEach(target=>{
        target.style.setProperty('--sp-disappear-fade', `${fade}ms`);
        // Preserve the Scene's current layout transform for every moving exit.
        // UP previously replaced a stacked Scene transform with a tiny translateY,
        // which looked like a teleport before fading. The CSS now adds its travel
        // distance on top of this captured anchor.
        if (motion !== 'stay') {
          const currentTransform=target.style.transform;
          const anchorTransform=currentTransform&&currentTransform!=='none'?currentTransform:'translate3d(0,0,0)';
          target.style.setProperty('--sp-disappear-anchor-transform',anchorTransform);
        } else {
          target.style.removeProperty('--sp-disappear-anchor-transform');
        }
        target.classList.toggle('is-disappear-up', motion === 'up');
        target.classList.toggle('is-disappear-down', motion === 'down');
        target.classList.toggle('is-disappear-left', motion === 'left');
        target.classList.toggle('is-disappear-right', motion === 'right');
        target.classList.toggle('is-disappear-up-left', motion === 'up-left');
        target.classList.toggle('is-disappear-up-right', motion === 'up-right');
        target.classList.toggle('is-disappear-down-left', motion === 'down-left');
        target.classList.toggle('is-disappear-down-right', motion === 'down-right');
        target.classList.toggle('is-disappear-shatter', motion === 'shatter');
        target.classList.toggle('is-disappear-explode', motion === 'explode');
        target.classList.toggle('is-disappear-stay', motion === 'stay');
        });
        this._presentationTimeout(() => {
          if (!article.isConnected) return;
          targets.forEach(target=>{if(target.isConnected)target.classList.add('is-disappearing');});
          emit(this.host, 'sceneplayer:disappear', { index: this.index, scene, phase: 'start', motion, scope });
          this._presentationTimeout(() => {
            if (!article.isConnected) return;
            targets.forEach(target=>{
              if(!target.isConnected)return;
              target.classList.add('is-disappeared');
              if(motion==='explode'||motion==='shatter')target.classList.remove('is-disappearing');
            });
            emit(this.host, 'sceneplayer:disappear', { index: this.index, scene, phase: 'end', motion, scope });
          }, fade);
        }, after);
      }
    }

    _startTyping(scene, node, typing) {
      this._stopTyping(true);
      // Keep the complete string in layout while revealing characters. Hiding
      // unrevealed glyph spans (instead of deleting text) stabilizes vertical
      // writing and lets both the frame and typewriter share one final geometry.
      const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
      const textNodes=[];
      let text;
      while((text=walker.nextNode())){if(!text.parentElement?.closest('rt,rp'))textNodes.push(text);}
      const parts=textNodes.map(original=>({original,chars:Array.from(original.data),marker:null,nodes:[]})).filter(part=>part.chars.length);
      const readings=[...node.querySelectorAll('ruby')].map(ruby=>({ruby,rt:ruby.querySelector('rt')}));
      const length=parts.reduce((sum,part)=>sum+part.chars.length,0);
      if(!length)return;
      for(const part of parts){
        const parent=part.original.parentNode;
        if(!parent)continue;
        part.marker=document.createComment('typewriter');
        parent.insertBefore(part.marker,part.original);
        const fragment=document.createDocumentFragment();
        part.nodes=part.chars.map(character=>{const span=document.createElement('span');span.className='sp-typing-char';span.style.visibility='hidden';span.textContent=character;fragment.appendChild(span);return span;});
        parent.insertBefore(fragment,part.original);
        part.original.remove();
      }
      const speed=Math.max(10,asNumber(typing.speed,55));
      const frame=node.closest('.sp-handdrawn-frame');
      const frameSizeBefore=frame?{width:frame.style.width,height:frame.style.height}:null;
      if(frame){
        const width=frame.offsetWidth,height=frame.offsetHeight;
        if(width>0&&height>0){frame.style.width=`${width}px`;frame.style.height=`${height}px`;}
      }
      const restoreFrameSize=()=>{if(frame&&frameSizeBefore){frame.style.width=frameSizeBefore.width;frame.style.height=frameSizeBefore.height;}};
      const restoreText=()=>{for(const part of parts){part.nodes.forEach(span=>span.remove());if(part.marker?.parentNode)part.marker.parentNode.replaceChild(part.original,part.marker);}};
      const cursor=document.createElement('span');
      cursor.className='sp-typing-cursor';
      cursor.setAttribute('aria-hidden','true');
      cursor.textContent=typing.cursor===false?'':'▍';
      let position=0;
      const reveal=count=>{
        let remaining=count,last=null;
        const visibleRubies=new Set();
        for(const part of parts){
          const shown=Math.min(part.chars.length,Math.max(0,remaining));
          part.nodes.forEach((span,index)=>{const visible=index<shown;span.style.visibility=visible?'':'hidden';if(visible){last=span;const ruby=span.closest('ruby');if(ruby)visibleRubies.add(ruby);}});
          remaining-=part.chars.length;
        }
        for(const item of readings){if(item.rt)item.rt.style.visibility=visibleRubies.has(item.ruby)?'':'hidden';}
        if(count>=length)cursor.remove();
        else if(last)last.after(cursor);
        else if(parts[0]?.nodes[0])parts[0].nodes[0].before(cursor);
      };
      node.classList.add('is-typing');
      reveal(0);
      emit(this.host,'sceneplayer:typingstart',{index:this.index,scene});
      const timer=setInterval(()=>{
        reveal(++position);
        if(position>=length){
          clearInterval(timer);
          const completedState=this.typingState?.timer===timer?this.typingState:null;
          if(completedState)this.typingState=null;
          node.classList.remove('is-typing');
          completedState?.cleanup?.();
          emit(this.host,'sceneplayer:typingend',{index:this.index,scene,skipped:false});
          this._scheduleAuto();
        }
      },speed);
      this.typingState={timer,node,text:scene.text,sceneId:scene.id,complete:()=>reveal(length),cleanup:()=>{cursor.remove();restoreText();readings.forEach(item=>{if(item.rt)item.rt.style.visibility='';});restoreFrameSize();}};
    }
    destroy(options = {}) {
      if (this.destroyed) return;
      const preserveHost = options?.preserveHost === true;
      [this.els?.bgA,this.els?.bgB].forEach(layer=>this._disposeBackgroundVideo(layer));
      if(this._immersiveRaf)cancelAnimationFrame(this._immersiveRaf);this._immersiveRaf=0;
      this.stopAuto();
      this._resetPresentationRuntime();
      this._resetBackgroundRuntime();
      this._stopAllAudio(true);
      if (this.endingAudio) {
        try { this.endingAudio.pause(); } catch (_) {}
        try { this.endingAudio.removeAttribute('src'); this.endingAudio.load(); } catch (_) {}
      }
      this._stopBufferedPersistent('bgm', 0);
      this._stopBufferedPersistent('ambient', 0);
      Array.from(this._bufferOneShots || []).forEach((rec) => { try { rec.source.stop(); } catch (_) {} });
      if (this._bufferOneShots) this._bufferOneShots.clear();
      this._disposeIOSMediaBank();
      if (this.audioContext && typeof this.audioContext.close === 'function') {
        try { this.audioContext.close(); } catch (_) {}
      }
      (this.oneshotPool || []).forEach((audio) => this._disposeAudioElement(audio));
      this.oneshotPool = [];
      this._bufferAudioCache?.clear();
      this._bufferAudioPromises?.clear();
      this.audioGainNodes.clear();
      this.audioSourceNodes.clear();
      this._bound.forEach(([el, event, fn, listenerOptions]) => el.removeEventListener(event, fn, listenerOptions));
      this._bound.length = 0;
      // Public Player can cross-fade an old Core instance while a fresh Core
      // instance is already mounted into the same host. In that case the old
      // instance must release its own listeners/audio WITHOUT clearing the
      // shared host, otherwise its delayed destroy wipes out the second read.
      if (!preserveHost) {
        this.host.innerHTML = '';
        this.host.classList.remove('sp-core','sp-immersive','sp-immersive-controls');
      }
      if (this._chatIconPreloadTimer) clearTimeout(this._chatIconPreloadTimer);
      this._chatIconPreloadTimer = 0;
      this._chatIconCache?.clear();
      this._pendingChatIconImages?.clear();
      this.destroyed = true;
    }
  }

  ScenePlayerCore.VERSION = '1.4.8-ios-ending-pre-finish';
  ScenePlayerCore.FORMAT_VERSION = '1.0';
  ScenePlayerCore.validate = assertSceneDocument;

  global.ScenePlayerCore = ScenePlayerCore;
})(typeof window !== 'undefined' ? window : globalThis);

/* Simultaneous Scene groups v1: contiguous members, one reader step. */
(function(global){
  'use strict';
  const P=global.ScenePlayerCore.prototype;
  P._simultaneousBounds=function(index=this.index){
    const scenes=this.document?.scenes||[];let start=index,end=index;
    const id=scenes[index]?.presentation?.simultaneousGroup;
    if(typeof id==='string'&&id){
      while(start>0&&scenes[start-1]?.presentation?.simultaneousGroup===id)start--;
      while(end+1<scenes.length&&scenes[end+1]?.presentation?.simultaneousGroup===id)end++;
    }
    return {start,end,id:end>start?id:null};
  };
  P._simultaneousUnits=function(){
    const units=[];for(let i=0;i<(this.document?.scenes.length||0);){const g=this._simultaneousBounds(i);units.push(g);i=g.end+1;}return units;
  };
  P._simultaneousVisible=function(display){
    const scenes=this.document.scenes,units=this._simultaneousUnits();
    if(!units.some(g=>g.id))return null;
    const at=units.findIndex(g=>this.index>=g.start&&this.index<=g.end);if(at<0)return null;
    let start=at;
    if(display==='overlay'){
      while(start>0&&(scenes[units[start-1].start].presentation?.display||'stack')==='overlay')start--;
      if(start>0)start--;
    }else if(display!=='solo'){
      if(scenes[units[at].start].presentation?.flow==='horizontal')start=Math.max(0,at-1);
      else {start=0;for(let i=at-1;i>=0;i--){const p=scenes[units[i].start].presentation||{};if(p.flow==='horizontal'||p.display==='solo'){start=i;break;}}}
    }
    start=Math.max(start,at-(this.options.maxStackVisible||4)+1);
    const entries=[];for(let i=start;i<=at;i++)for(let j=units[i].start;j<=units[i].end;j++)entries.push({scene:scenes[j],index:j});
    return entries;
  };
  P._positionSimultaneous=function(nodes,entries,display){
    const positions=this._positionOverlayNodes(nodes,entries),units=[];
    positions.forEach((pos,i)=>{
      const g=this._simultaneousBounds(entries[i].index);let unit=units[units.length-1];
      if(!unit||unit.start!==g.start){unit={...g,positions:[]};units.push(unit);}unit.positions.push(pos);
    });
    const stage=this.els.stage.getBoundingClientRect();
    const box=unit=>{
      const rects=unit.positions.map(p=>{const r=this._measureSceneGeometry(p.node,stage);return {left:p.x+r.inkLeft,right:p.x+r.inkRight,top:p.y+r.inkTop,bottom:p.y+r.inkBottom};});
      return {left:Math.min(...rects.map(r=>r.left)),right:Math.max(...rects.map(r=>r.right)),top:Math.min(...rects.map(r=>r.top)),bottom:Math.max(...rects.map(r=>r.bottom))};
    };
    const move=(unit,dx,dy)=>unit.positions.forEach(p=>{p.x+=dx;p.y+=dy;});
    for(let i=units.length-2;i>=0;i--){
      const next=units[i+1],prev=units[i],p=this.document.scenes[next.start].presentation||{};
      if(display==='overlay'||(p.display||'stack')==='overlay')continue;
      const a=box(prev),b=box(next),gap=this._sceneGap(this.document.scenes[prev.start],this.document.scenes[next.start]);
      if(p.flow==='horizontal'){
        const vertical=p.text?.writingMode==='vertical-rl';move(prev,vertical?b.right+gap-a.left:b.left-gap-a.right,0);
      }else move(prev,0,b.top-gap-a.bottom);
    }
    positions.forEach(p=>p.node.style.transform=`translate3d(${Math.round(p.x)}px,${Math.round(p.y)}px,0)`);
    return positions;
  };
  P._renderSimultaneousVisible=function(visible,active,display,isForward){
    this._simultaneousLayoutPending=true;
    const g=this._simultaneousBounds(),old=new Map([...this.els.scenes.querySelectorAll('.sp-scene')].map(n=>[n.dataset.sceneId,n]));
    if(!isForward){this.els.scenes.innerHTML='';old.clear();}
    const nodes=[];visible.forEach(({scene,index})=>{
      let node=old.get(scene.id);old.delete(scene.id);
      const current=index>=g.start&&index<=g.end;
      if(!node)node=this._sceneNode(scene,current,current?0:1);
      node.classList.toggle('is-active',current);node.classList.add('is-visible');node.classList.remove('entering');
      node.dataset.age=current?'0':String(Math.max(1,this._simultaneousUnits().filter(u=>u.start>index&&u.start<=g.start).length));
      node.dataset.simultaneousMember=current?'active':'past';
      if(current){
        node.style.transition='none';node.style.opacity='';
        // Suppress the entire member before its delay, including balloons and images.
        // Directional WAAPI animations can otherwise expose their initial position.
        if(this._effectDelayMs(scene)>0)node.dataset.simultaneousWaiting='true';
        else delete node.dataset.simultaneousWaiting;
      }
      if(node.parentNode!==this.els.scenes)this.els.scenes.appendChild(node);
      nodes.push(node);
    });
    old.forEach(node=>node.remove());
    this._positionSimultaneous(nodes,visible,display);
    this.maxVisitedIndex=Math.max(this.maxVisitedIndex,g.end);
    const epoch=this._simultaneousEpoch=(this._simultaneousEpoch||0)+1;
    // One shared paint boundary starts all members. Individual delays remain local.
    requestAnimationFrame(()=>{
      if(this.destroyed||this._simultaneousEpoch!==epoch||this._simultaneousBounds().start!==g.start)return;
      this._simultaneousLayoutPending=false;
      for(let i=0;i<nodes.length;i++)if(visible[i].index>=g.start&&visible[i].index<=g.end){
        const member=visible[i].scene,node=nodes[i],timing=member.presentation?.effectTiming||{};
        const wait=this._effectDelayMs(member);
        if(wait>0)this._presentationTimeout(()=>{
          if(node.isConnected&&this._simultaneousEpoch===epoch)delete node.dataset.simultaneousWaiting;
        },wait);
        if(node.dataset.entryMotion!=='still'&&typeof node.animate==='function'&&!global.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){
          const horizontal=member.presentation?.flow==='horizontal',vertical=member.presentation?.text?.writingMode==='vertical-rl';
          const dx=horizontal?(vertical?-13:13):0,dy=horizontal?0:13;
          const final=node.style.transform;
          node._simultaneousEntryAnimation=node.animate([{transform:`${final} translate(${dx}px,${dy}px)`,opacity:0},{transform:final,opacity:1}],{duration:Math.max(80,(Number(timing.duration)||.8)*1000),delay:this._effectDelayMs(member),fill:'backwards',easing:'cubic-bezier(.16,.72,.17,1)'});
        }
        this._activatePresentation(visible[i].scene,nodes[i]);
        requestAnimationFrame(()=>{if(nodes[i].isConnected)nodes[i].style.transition='';});
      }
      this._scheduleAuto();
    });
  };
  const originalPosition=P._positionSceneNodes;
  P._positionSceneNodes=function(nodes,entries,gap=0){
    if(entries.some(entry=>this._simultaneousBounds(entry.index).id))return this._positionSimultaneous(nodes,entries,this.document?.scenes[this._simultaneousBounds().start]?.presentation?.display||'stack');
    return originalPosition.call(this,nodes,entries,gap);
  };
  const originalFinish=P._finishVisibleEntranceEffects;
  P._finishVisibleEntranceEffects=function(){
    this.els?.scenes?.querySelectorAll('.sp-scene').forEach(n=>{n._simultaneousEntryAnimation?.cancel();n._simultaneousEntryAnimation=null;delete n.dataset.simultaneousWaiting;});
    return originalFinish.call(this);
  };
  Object.defineProperty(P,'progress',{configurable:true,get(){return this.document?(this._simultaneousBounds().end+1)/this.document.scenes.length:0;}});
  const originalNext=P.next;
  P.next=function(){
    const g=this._simultaneousBounds();if(!g.id)return originalNext.call(this);
    if(!this.document||this.ended)return false;
    if(this._stopTyping(true)){this._scheduleAuto();return true;}
    this._clearAutoTimer();this._finishVisibleEntranceEffects();this._clearPresentationTimers();
    if(g.end+1>=this.document.scenes.length){this.finish();return false;}
    this.index=g.end+1;this.maxVisitedIndex=Math.max(this.maxVisitedIndex,this.index);this._audioRenderMode='advance';this._render();
    this.host.dispatchEvent(new CustomEvent('sceneplayer:scenechange',{detail:{index:this.index,scene:this.currentScene,direction:'next'}}));return true;
  };
  const originalGoTo=P.goTo;
  P.goTo=function(target,options={}){
    let i=typeof target==='number'?target:this.document?.scenes.findIndex(s=>s.id===target);
    if(Number.isInteger(i)&&i>=0&&!this.options.historyAllScenes)i=this._simultaneousBounds(i).start;
    return originalGoTo.call(this,i,options);
  };
  const originalNode=P._sceneNode;
  P._sceneNode=function(scene,active,age){
    const g=this._simultaneousBounds(),i=this.document?.scenes.indexOf(scene);
    if(!this._simultaneousHistoryBuilding&&g.id&&i>=g.start&&i<=g.end){active=true;age=0;}
    return originalNode.call(this,scene,active,age);
  };
  const originalStop=P._stopTyping,originalStart=P._startTyping;
  P._stopTyping=function(complete=false){
    if(this._simultaneousStartingTyping)return false;
    let stopped=false;const states=new Set(this._simultaneousTyping?.values()||[]);if(this.typingState)states.add(this.typingState);
    this._simultaneousTyping?.clear();
    for(const state of states){this.typingState=state;stopped=originalStop.call(this,complete)||stopped;}
    return stopped;
  };
  P._startTyping=function(scene,node,typing){
    if(!this._simultaneousBounds().id)return originalStart.call(this,scene,node,typing);
    this._simultaneousTyping ||= new Map();
    const begin=()=>{
      this._simultaneousStartingTyping=true;
      try{originalStart.call(this,scene,node,typing);if(this.typingState)this._simultaneousTyping.set(scene.id,this.typingState);}finally{this._simultaneousStartingTyping=false;}
    };
    const delay=this._effectDelayMs(scene);
    if(!delay){begin();return;}
    node.style.visibility='hidden';node.classList.add('is-typing');
    let timer;const state={node,sceneId:scene.id,pending:true,complete:()=>{node.style.visibility='';},cleanup:()=>{clearTimeout(timer);node.style.visibility='';node.classList.remove('is-typing');}};
    timer=this._presentationTimeout(()=>{this._simultaneousTyping.delete(scene.id);node.style.visibility='';node.classList.remove('is-typing');if(node.isConnected)begin();},delay);
    this._simultaneousTyping.set(scene.id,state);this.typingState=state;
  };
  const originalAuto=P._scheduleAuto;
  P._scheduleAuto=function(){
    if(this._simultaneousLayoutPending)return;
    if(this._simultaneousTyping?.size){for(const [id,state] of this._simultaneousTyping)if(!state.node?.classList.contains('is-typing'))this._simultaneousTyping.delete(id);this.typingState=this._simultaneousTyping.values().next().value||null;}
    const g=this._simultaneousBounds();if(!g.id)return originalAuto.call(this);
    if(!this.auto||this.ended||this.typingState)return;
    this._clearAutoTimer();const scenes=this.document.scenes;
    const pause=Math.max(...scenes.slice(g.start,g.end+1).map(s=>Math.max(s.pause==null?this.options.autoDelay:Math.max(0,Number(s.pause)||0),(this._effectDelayMs(s)+Math.max(0,Number(s.presentation?.effectTiming?.duration)||.8)*1000))));
    const cue=Number(scenes[g.start].cueAt),nextCue=Number(scenes[g.end+1]?.cueAt);
    if(!this.playbackTimelineStartedAt)this.playbackTimelineStartedAt=performance.now()-(Number.isFinite(cue)?cue:0);
    const delay=Number.isFinite(nextCue)?Math.max(0,this.playbackTimelineStartedAt+nextCue-performance.now()):pause;
    this.autoTimer=setTimeout(()=>{this.autoTimer=null;this._waitVideoAuto(()=>this.next());},this._videoAutoDelay(delay));
  };
  const originalAudio=P._applySceneAudio,originalQueue=P._queueInitialOneShots;
  P._applySceneAudio=function(scene,reconstruct=false){
    const i=this.document?.scenes.indexOf(scene),g=this._simultaneousBounds(i);if(!g.id)return originalAudio.call(this,scene,reconstruct);
    const head=this.document.scenes[g.start];
    for(const cmd of head.audio||[])if(cmd.channel!=='oneshot')this._applyAudioCommand(cmd,reconstruct);
    if(!reconstruct)for(const member of this.document.scenes.slice(g.start,g.end+1)){
      const play=()=>{for(const cmd of member.audio||[])if(cmd.channel==='oneshot')this._applyAudioCommand(cmd,false);};
      const delay=this._effectDelayMs(member);
      if(delay)this._presentationTimeout(play,delay);else play();
    }
  };
  P._queueInitialOneShots=function(scene){
    const i=this.document?.scenes.indexOf(scene),g=this._simultaneousBounds(i);if(!g.id)return originalQueue.call(this,scene);
    for(const member of this.document.scenes.slice(g.start,g.end+1)){
      const delay=this._effectDelayMs(member);
      const run=()=>originalQueue.call(this,member);
      if (delay && this._openingSECues) this._openingSECues.push(() => this._presentationTimeout(run,delay));
      else if (delay) this._presentationTimeout(run,delay);
      else run();
    }
  };

  // PAST uses reading units. Studio's all-Scene navigator stays individually editable.
  P._simultaneousHistoryCard=function(item,body,group){
    item.classList.add('sp-history-group');
    item.dataset.groupEnd=String(group.end);
    const viewport=document.createElement('span'),canvas=document.createElement('span'),layer=document.createElement('span');
    viewport.className='sp-history-group-viewport';canvas.className='sp-history-group-canvas';layer.className='sp-scenes sp-history-group-scenes';
    canvas.appendChild(layer);viewport.appendChild(canvas);body.appendChild(viewport);
    const entries=[],nodes=[];
    for(let i=group.start;i<=group.end;i++){
      const scene=this.document.scenes[i];
      this._simultaneousHistoryBuilding=true;
      let node;try{node=this._sceneNode(scene,false,0);}finally{this._simultaneousHistoryBuilding=false;}
      node.classList.remove('is-active','entering','is-typing');node.classList.add('is-visible');
      delete node.dataset.simultaneousWaiting;
      node.querySelectorAll('[tabindex],a,button,input,video,audio').forEach(el=>{el.setAttribute('tabindex','-1');});
      // Avoid duplicate SVG filter IDs shared with the live stage.
      node.querySelectorAll('[id]').forEach(el=>{const old=el.id,id=old+'-past-'+i;el.id=id;node.querySelectorAll('*').forEach(child=>{for(const attr of [...child.attributes])if(attr.value.includes('url(#'+old+')'))child.setAttribute(attr.name,attr.value.replaceAll('url(#'+old+')','url(#'+id+')'));});});
      layer.appendChild(node);nodes.push(node);entries.push({scene,index:i});
    }
    const layout=()=>{
      if(!viewport.isConnected||!this.historyOpen)return;
      const w=Math.max(1,this.els.stage.clientWidth),h=Math.max(1,this.els.stage.clientHeight);
      canvas.style.width=w+'px';canvas.style.height=h+'px';canvas.style.transform='none';
      nodes.forEach(node=>node.querySelectorAll('.sp-text[data-writing-mode="vertical-rl"],.sp-subtext[data-writing-mode="vertical-rl"]').forEach(text=>this._syncVerticalTextHeight?.(text)));
      this._positionOverlayNodes(nodes,entries);
      const available=body.clientWidth||viewport.clientWidth;
      const heightLimit=this._historyHorizontal?Math.max(1,body.clientHeight):Infinity;
      const scale=Math.min(1,Math.max(1,available)/w,heightLimit/h);
      viewport.style.height=(h*scale)+'px';canvas.style.transform='scale('+scale+')';
      this.historyMetrics=null;this._scheduleHistoryDepth();
    };
    (this._simultaneousHistoryLayouts ||= []).push(layout);
    canvas.querySelectorAll('img').forEach(img=>img.addEventListener('load',layout,{once:true}));
  };
  const originalHistory=P._renderHistory;
  P._renderHistory=function(){
    this._simultaneousHistoryObserver?.disconnect();
    this._simultaneousHistoryLayouts=[];
    originalHistory.call(this);
    const layouts=this._simultaneousHistoryLayouts;
    if(layouts.length&&typeof ResizeObserver==='function'){
      this._simultaneousHistoryObserver=new ResizeObserver(()=>{if(this._simultaneousHistoryLayouts===layouts)layouts.forEach(layout=>layout());});
      this._simultaneousHistoryObserver.observe(this.els.stage);
      this._simultaneousHistoryObserver.observe(this.els.historyScroll);
    }
    requestAnimationFrame(()=>{if(this._simultaneousHistoryLayouts!==layouts)return;layouts.forEach(layout=>layout());this._centerHistoryOnCurrent();});
    this.host.ownerDocument.fonts?.ready.then(()=>{if(this._simultaneousHistoryLayouts===layouts)layouts.forEach(layout=>layout());});
  };

  const originalCloseHistory=P.closeHistory;
  P.closeHistory=function(options={}){
    this._simultaneousHistoryObserver?.disconnect();this._simultaneousHistoryObserver=null;
    this._simultaneousHistoryLayouts=[];
    return originalCloseHistory.call(this,options);
  };
  const originalDestroy=P.destroy;
  P.destroy=function(options={}){
    this._simultaneousHistoryObserver?.disconnect();this._simultaneousHistoryObserver=null;this._simultaneousHistoryLayouts=[];
    return originalDestroy.call(this,options);
  };
  const originalBackground=P._applyBackgroundForIndex;
  P._applyBackgroundForIndex=function(index){return originalBackground.call(this,this._simultaneousBounds(index).start);};
  const originalCore=P._applyCorePresentation;
  P._applyCorePresentation=function(scene){const i=this.document?.scenes.indexOf(scene);return originalCore.call(this,this.document?.scenes[this._simultaneousBounds(i).start]||scene);};
})(typeof window!=='undefined'?window:globalThis);

/* Page bundles: Bookstore V2.11.8 ring geometry, opening spin and inertial capture.
   Source: bookstore/bookstore.js (setBookPose, playFirstViewSpin, coastAndSnap).
   Real pages only; the live card window is bounded without duplicating pages. */
(function(global){
  'use strict';
  const P=global.ScenePlayerCore.prototype;
  P._createScenePageRing=function(scene,image,pages,openPage,options={}){
    const core=this,root=document.createElement('div'),stage=document.createElement('div');
    root.className='sp-scene-image sp-page-ring';root.dataset.bundleLayout='ring';root.dataset.ready='pending';
    root.setAttribute('role','group');root.setAttribute('aria-label',image.alt||'ページ束の円環');root.tabIndex=0;
    stage.className='sp-page-ring-stage';root.appendChild(stage);
    const controls=document.createElement('div');controls.className='sp-page-ring-controls';
    const prev=document.createElement('button'),next=document.createElement('button'),open=document.createElement('button'),count=document.createElement('span');
    const en=core.options.uiLanguage==='en',canOpen=options.canOpen!==false;
    for(const b of [prev,next,open])b.type='button';
    prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label',en?'Previous page':'前のページ');next.setAttribute('aria-label',en?'Next page':'次のページ');
    open.textContent=en?'Open page':'ページを開く';open.disabled=!canOpen;count.hidden=image.showPageCount===false;count.className='sp-page-ring-count';count.setAttribute('aria-live','polite');
    controls.append(prev,count,next,open);root.appendChild(controls);
    const hint=document.createElement('div');hint.className='sp-page-ring-hint';hint.textContent=en?'Drag to rotate · Tap the center page to open':'左右に回して選ぶ・中央のページをタップで開く';root.appendChild(hint);
    function setGuides(settings={}){
      prev.hidden=next.hidden=settings.arrows===false;
      open.hidden=settings.open===false;
      hint.hidden=settings.hint===false;
      controls.hidden=prev.hidden&&next.hidden&&open.hidden&&count.hidden;
    }
    setGuides(image.ringGuide||{});
    function setAppearance(value){root.dataset.ringAppearance=value==='image'?'image':'book';}
    setAppearance(image.ringAppearance);
    let index=0,center=0,depth=1,raf=0,epoch=0,disposed=false,started=false,busy=false,drag=null,suppressClickUntil=0,ro=null;
    const nodes=new Map(),n=pages.length;
    const norm=i=>((i%n)+n)%n;
    const wrappedOffsetFrom=(c,i)=>{let d=i-c;while(d>n/2)d-=n;while(d<-n/2)d+=n;return d;};
    // Kept numerically identical to the Bookstore's setBookPose().
    const RING_STEP_DEG=27;
    function setBookPose(b,pos,introDepth=1){
      const angle=pos*RING_STEP_DEG,rad=angle*Math.PI/180;
      const radius=Math.min(430,Math.max(320,stage.clientWidth*.52));
      const intro=Math.max(.08,Math.min(1,introDepth));
      const x=Math.sin(rad)*radius*intro;
      const depth=1-Math.cos(rad);
      const focus=Math.exp(-Math.pow(Math.abs(angle)/23,2));
      const z=-55 + focus*190 - depth*145 - (1-intro)*250;
      const y=depth*14;
      const scale=Math.max(.08,(.64 + focus*.46 - depth*.07)*(.22 + .78*intro));
      const bright=Math.max(.44,.74 + focus*.30 - depth*.11);
      const opacity=Math.max(.10,(.70 + focus*.28 - depth*.18)*(.30 + .70*intro));
      b.style.setProperty('--ring-x',`${x}px`);b.style.setProperty('--ring-y',`${y}px`);b.style.setProperty('--ring-z',`${z}px`);
      b.style.setProperty('--ring-rot',`${angle*-0.72}deg`);b.style.setProperty('--ring-scale',scale.toFixed(4));
      b.style.setProperty('--ring-bright',bright.toFixed(4));b.style.setProperty('--ring-opacity',opacity.toFixed(4));
      b.style.zIndex=String(1000-Math.round(depth*100));b.classList.toggle('is-far',Math.abs(angle)>105);
    }
    function card(i){
      const b=document.createElement('button');b.type='button';b.className='sp-page-ring-book';b.dataset.pageIndex=String(i);
      b.setAttribute('aria-label',`${i+1} / ${n}${pages[i].alt?' '+pages[i].alt:''}`);
      const shell=document.createElement('span');shell.className='sp-page-ring-shell';
      for(const part of ['spine','pages','bottom','face']){const el=document.createElement('span');el.className='sp-page-ring-'+part;shell.appendChild(el);if(part==='face'){const img=document.createElement('img');img.alt=pages[i].alt||'';img.decoding='async';img.draggable=false;img.src=pages[i].src;el.appendChild(img);}}
      b.appendChild(shell);stage.appendChild(b);nodes.set(i,b);return b;
    }
    function render(c=center,d=depth){
      center=c;depth=d;const keep=new Set();
      // Walking slots, rather than all 100 pages, keeps drag-time work bounded.
      for(let slot=-6;slot<=6;slot++){
        const i=norm(Math.round(center)+slot),pos=wrappedOffsetFrom(center,i);
        if(Math.abs(pos)>5.5||keep.has(i))continue;keep.add(i);
        const b=nodes.get(i)||card(i);setBookPose(b,pos,depth);
        const selected=i===index;b.tabIndex=selected?0:-1;b.setAttribute('aria-current',selected?'page':'false');
      }
      for(const [i,b] of nodes)if(!keep.has(i)){b.remove();nodes.delete(i);}
      root.dataset.pageIndex=String(index);count.textContent=`${index+1} / ${n}`;
    }
    function active(){const article=root.closest('.sp-scene');return root.isConnected&&!core.ended&&!core.destroyed&&article?.classList.contains('is-active')&&!core.historyOpen;}
    function cancel(){epoch++;cancelAnimationFrame(raf);raf=0;}
    function finish(){cancel();busy=false;drag=null;root.dataset.ready='ready';root.classList.remove('is-intro-spinning','is-dragging');render(index,1);}
    function dispose(){if(disposed)return;disposed=true;cancel();ro?.disconnect();ro=null;core._pageRingControllers?.delete(api);}
    function animate(from,to,duration,apply,done){
      cancel();const token=epoch,t0=performance.now();busy=true;
      const frame=now=>{
        raf=0;if(disposed||token!==epoch)return;if(!active()){finish();return;}
        const t=Math.min(1,(now-t0)/duration);apply(from+(to-from)*(1-Math.pow(1-t,3)),t);
        if(t<1)raf=requestAnimationFrame(frame);else{busy=false;done?.();core._scheduleAuto();}
      };raf=requestAnimationFrame(frame);
    }
    function settle(target,duration=300){
      const to=Math.round(target);animate(center,to,duration,c=>render(c,1),()=>{index=norm(to);center=index;render(index,1);});
    }
    function move(delta){if(disposed||root.dataset.ready!=='ready')return;settle(center+delta,190+Math.abs(delta)*72);}
    function select(i){finish();index=norm(i);render(index,1);}
    function choose(i){if(Date.now()<suppressClickUntil||root.dataset.ready!=='ready')return;const off=wrappedOffsetFrom(index,i);if(Math.abs(off)<.01){select(i);if(canOpen)openPage(i);}else move(off);}
    async function preload(){
      const travel=Math.min(10,Math.max(5.5,n*.42)),ids=new Set();
      for(let k=0;k<=Math.ceil(travel);k++)for(const off of [-1,0,1])ids.add(norm(Math.round(index-travel+travel*k/Math.ceil(travel))+off));
      await Promise.all([...ids].slice(0,14).map(i=>new Promise(resolve=>{const img=new Image();let timer;const done=()=>{clearTimeout(timer);resolve();};img.decoding='async';img.onload=()=>Promise.resolve(img.decode?.()).catch(()=>{}).then(done);img.onerror=done;timer=setTimeout(done,3200);img.src=pages[i].src;if(img.complete&&img.naturalWidth)img.onload();})));
    }
    async function start(delay=0){
      if(started||disposed)return;started=true;busy=true;core._clearAutoTimer();
      core._pageRingControllers ||= new Set();core._pageRingControllers.add(api);
      if(typeof ResizeObserver==='function'){ro=new ResizeObserver(()=>{if(!disposed)render();});ro.observe(root);}
      const token=++epoch;
      // Decode and the authored delay run together; neither exposes a full-size first frame.
      await Promise.all([preload(),new Promise(resolve=>{if(delay>0)core._presentationTimeout(resolve,delay);else resolve();})]);
      if(disposed||epoch!==token)return;if(!active()){finish();return;}
      if(global.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){finish();core._scheduleAuto();return;}
      root.dataset.ready='spinning';root.classList.add('is-intro-spinning');
      const travel=Math.min(10,Math.max(5.5,n*.42)),from=index-travel,t0=performance.now(),duration=2350;
      render(from,.10);
      function frame(now){
        raf=0;if(disposed||epoch!==token)return;if(!active()){finish();return;}
        const t=Math.min(1,(now-t0)/duration),e=1-Math.pow(1-t,4.6),approach=1-Math.pow(1-t,1.72);
        render(from+(index-from)*e,.10+.90*approach);
        if(t<1)raf=requestAnimationFrame(frame);else{busy=false;root.dataset.ready='ready';root.classList.remove('is-intro-spinning');render(index,1);core._scheduleAuto();}
      }raf=requestAnimationFrame(frame);
    }
    function coast(velocity){
      cancel();const token=epoch,origin=center,softTravel=Math.min(5.6,2.2+Math.abs(velocity)*210);let pos=center,v=velocity,last=performance.now();busy=true;
      const frame=now=>{
        raf=0;if(disposed||token!==epoch)return;if(!active()){finish();return;}
        const dt=Math.min(32,now-last);last=now;pos+=v*dt;const travel=Math.abs(pos-origin),edge=Math.max(0,(travel-softTravel*.82)/(softTravel*.18));
        v*=Math.pow(.974-Math.min(1,edge)*.010,dt/16.67);render(pos,1);
        if(Math.abs(v)>.00115&&travel<softTravel)raf=requestAnimationFrame(frame);else settle(pos,280+Math.abs(Math.round(pos)-pos)*240);
      };raf=requestAnimationFrame(frame);
    }
    for(const type of ['touchstart','touchmove','touchend','touchcancel'])root.addEventListener(type,e=>{e.stopPropagation();if(type==='touchmove'&&e.cancelable)e.preventDefault();},{passive:false});
    root.addEventListener('pointerdown',e=>{
      e.stopPropagation();if(e.target.closest('.sp-page-ring-controls')||e.button>0||root.dataset.ready!=='ready')return;
      cancel();busy=true;core._clearAutoTimer();drag={id:e.pointerId,x:e.clientX,start:center,lastX:e.clientX,lastT:performance.now(),vx:0,moved:false};
      root.classList.add('is-dragging');root.setPointerCapture?.(e.pointerId);
    });
    root.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id)return;e.stopPropagation();const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<5)return;
      drag.moved=true;e.preventDefault();const now=performance.now(),dt=Math.max(1,now-drag.lastT);drag.vx=(e.clientX-drag.lastX)/dt;drag.lastX=e.clientX;drag.lastT=now;
      const screenScale=root.getBoundingClientRect().width/(root.offsetWidth||1),spacing=Math.min(210,Math.max(145,stage.clientWidth*.39))*screenScale;
      render(drag.start-dx/spacing,1);
    });
    const end=(e,cancelled=false)=>{
      if(!drag||e.pointerId!==drag.id)return;e.stopPropagation();const d=drag;drag=null;root.classList.remove('is-dragging');try{root.releasePointerCapture?.(e.pointerId);}catch(_){}
      if(cancelled){settle(center);return;}
      if(d.moved){suppressClickUntil=Date.now()+360;const screenScale=root.getBoundingClientRect().width/(root.offsetWidth||1),spacing=Math.min(210,Math.max(145,stage.clientWidth*.39))*screenScale;coast(-d.vx/spacing*.66);}
      else{busy=false;const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest('.sp-page-ring-book');if(hit&&root.contains(hit))choose(Number(hit.dataset.pageIndex));suppressClickUntil=Date.now()+220;core._scheduleAuto();}
    };
    root.addEventListener('pointerup',e=>end(e));root.addEventListener('pointercancel',e=>end(e,true));
    root.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(e.target.closest('.sp-page-ring-controls'))return;const b=e.target.closest('.sp-page-ring-book');if(b)choose(Number(b.dataset.pageIndex));});
    root.addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();e.stopPropagation();if(root.dataset.ready==='ready')move((e.deltaX||e.deltaY)>0?1:-1);},{passive:false});
    root.addEventListener('keydown',e=>{if(e.target.closest('.sp-page-ring-controls')){e.stopPropagation();return;}if(['ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();if(e.key==='ArrowLeft')move(-1);else if(e.key==='ArrowRight')move(1);else choose(index);}});
    prev.onclick=e=>{e.preventDefault();e.stopPropagation();move(-1);};next.onclick=e=>{e.preventDefault();e.stopPropagation();move(1);};open.onclick=e=>{e.preventDefault();e.stopPropagation();choose(index);};
    const api={root,start,finish,dispose,select,setGuides,setAppearance,get busy(){return busy;},get index(){return index;}};
    root._pageRing=api;root._sceneImageOpenForReading=e=>{e?.preventDefault?.();e?.stopPropagation?.();choose(index);};
    render(0,1);
    if(core._simultaneousHistoryBuilding||!root.closest('.sp-scene'))root.dataset.ready='pending';
    return api;
  };
  const originalActivate=P._activatePresentation;
  P._activatePresentation=function(scene,article){
    originalActivate.call(this,scene,article);
    article.querySelectorAll('.sp-page-ring').forEach(root=>root._pageRing?.start(this._effectDelayMs(scene)));
  };
  const originalRender=P._render;
  P._render=function(){
    const result=originalRender.apply(this,arguments);
    this._pageRingControllers?.forEach(r=>{if(!r.root.isConnected)r.dispose();else if(!r.root.closest('.sp-scene')?.classList.contains('is-active'))r.finish();});return result;
  };
  const originalFinish=P._finishVisibleEntranceEffects;
  P._finishVisibleEntranceEffects=function(){this._pageRingControllers?.forEach(r=>r.finish());return originalFinish.call(this);};
  const originalAuto=P._scheduleAuto;
  P._scheduleAuto=function(){
    if([...this._pageRingControllers||[]].some(r=>r.busy&&r.root.isConnected&&r.root.closest('.sp-scene')?.classList.contains('is-active'))){this._clearAutoTimer();return;}
    return originalAuto.call(this);
  };
  const originalHistory=P.openHistory;
  P.openHistory=function(){this._pageRingControllers?.forEach(r=>r.finish());return originalHistory.apply(this,arguments);};
  const originalDestroy=P.destroy;
  P.destroy=function(){this._pageRingControllers?.forEach(r=>r.dispose());this._pageRingControllers?.clear();return originalDestroy.apply(this,arguments);};
})(typeof window!=='undefined'?window:globalThis);

// Decorative ending image, shared by all Player variants and Studio chrome refresh.
(function(global){
  const P=global.ScenePlayerCore?.prototype;if(!P)return;
  P._syncEndingImage=function(){
    const copy=this.els?.endingTitle?.closest('.sp-ending-copy');if(!copy)return;
    let logo=copy.querySelector('.sp-ending-logo');
    const image=this.document?.ending?.image;
    const label=String(this.document?.ending?.label??this.document?.ending?.title??'').trim();
    this.els.endingTitle.hidden=!!image?.src&&!label;
    if(!image?.src){logo?.remove();return;}
    if(!logo){logo=document.createElement('img');logo.className='sp-ending-logo';logo.alt='';logo.draggable=false;copy.insertBefore(logo,copy.firstChild);}
    if(logo.getAttribute('src')!==image.src)logo.src=image.src;
    logo.style.width=`${Math.max(24,Math.min(720,Number(image.width)||160))}px`;
  };
  for(const key of ['load','refreshDocumentChrome']){
    const original=P[key];if(!original)continue;
    P[key]=function(){const result=original.apply(this,arguments);this._syncEndingImage();return result;};
  }
})(typeof window!=='undefined'?window:globalThis);

// Phase 3.1: page video is separate from static cover art and ending logo.
(function(global){
 const P=global.ScenePlayerCore?.prototype;if(!P)return;
 const iosPageLoop=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 function stopPageVideo(v){v._ahPageDispose?.();v.pause();v.removeAttribute('src');v.load();}
 function guardPageVideo(v,root){
  if(!iosPageLoop||v._ahPageDispose)return;
  v.loop=false;
  const active=()=>v.isConnected&&!root.hidden&&!document.hidden&&!!v.getAttribute('src');
  let last=-1,still=0,lastRecovery=0,recoveries=0,seekAt=0;
  const play=()=>{if(active()&&!v.error)v.play()?.catch(()=>{});};
  const restart=()=>{if(!active()||v.seeking||v.error)return;try{v.currentTime=0;}catch(_){}play();};
  const reload=()=>{if(!active())return;const src=v.getAttribute('src');v.pause();v.src=src;v.load();play();};
  const tick=()=>{
   if(!active()){still=0;seekAt=0;return;}
   const now=performance.now(),t=v.currentTime,d=v.duration;
   if(v.seeking){if(!seekAt)seekAt=now;if(now-seekAt>1800&&now-lastRecovery>2000){lastRecovery=now;seekAt=0;reload();}return;}
   seekAt=0;
   if(Math.abs(t-last)>.02){still=0;recoveries=0;}else still++;
   last=t;
   if(v.ended||(Number.isFinite(d)&&t>=d-.12&&t>.12)){if(now-lastRecovery>350){lastRecovery=now;restart();}return;}
   if(still<5||now-lastRecovery<1500)return;
   lastRecovery=now;still=0;recoveries++;
   if(v.error||recoveries>=2){reload();}else if(v.paused){play();}else{restart();}
  };
  const resume=()=>{if(active()&&v.paused)play();};
  v.addEventListener('ended',restart);v.addEventListener('seeked',resume);v.addEventListener('loadeddata',resume);
  document.addEventListener('visibilitychange',resume);
  const timer=setInterval(tick,250);
  v._ahPageDispose=()=>{clearInterval(timer);v.removeEventListener('ended',restart);v.removeEventListener('seeked',resume);v.removeEventListener('loadeddata',resume);document.removeEventListener('visibilitychange',resume);v._ahPageDispose=null;};
 }
 P._syncPageVideos=function(){
  for(const page of ['cover','ending']){
   const root=this.els?.[page];if(!root)continue;
   const target=page==='cover'?this.els.coverBg:root;
   const cfg=this.document?.[page]?.backgroundVideo;
   let layer=target.querySelector(':scope > .sp-page-video-layer');
   if(root.hidden||!cfg?.src){if(layer){const v=layer.querySelector('video');stopPageVideo(v);layer.remove();}continue;}
   if(!layer){layer=document.createElement('div');layer.className='sp-page-video-layer';Object.assign(layer.style,{position:'absolute',inset:'0',overflow:'hidden',pointerEvents:'none',zIndex:page==='ending'?'-1':'0'});const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.playsInline=true;v.loop=true;v.preload='metadata';Object.assign(v.style,{width:'100%',height:'100%',display:'block'});layer.append(v);target.prepend(layer);}
   const v=layer.querySelector('video');const mode=cfg.playback==='once'?'once':'loop';if(v._ahPageMode!==mode){v._ahPageDispose?.();v._ahPageMode=mode;v.loop=mode==='loop';if(v.getAttribute('src')===cfg.src){try{v.currentTime=0;}catch(_){}}}if(mode==='loop')guardPageVideo(v,root);v.style.objectFit=cfg.fit==='contain'?'contain':'cover';v.style.objectPosition=cfg.position||'center center';if(v.getAttribute('src')!==cfg.src){v.src=cfg.src;v.play()?.catch(()=>{});}else if(v.paused&&(mode!=='once'||!v.ended))v.play()?.catch(()=>{});
  }
 };
 for(const key of ['load','refreshDocumentChrome','showCover','finish']){const old=P[key];if(!old)continue;P[key]=function(){const result=old.apply(this,arguments);if(!this._pageVideoObserver&&this.els?.cover&&this.els?.ending){this._pageVideoObserver=new MutationObserver(()=>this._syncPageVideos());for(const page of ['cover','ending'])this._pageVideoObserver.observe(this.els[page],{attributes:true,attributeFilter:['hidden']});}this._syncPageVideos();return result;};}
 const destroy=P.destroy;P.destroy=function(){this._pageVideoObserver?.disconnect();this._pageVideoObserver=null;for(const page of ['cover','ending']){const root=this.els?.[page];const layer=root?.querySelector('.sp-page-video-layer');if(layer){const v=layer.querySelector('video');stopPageVideo(v);layer.remove();}}return destroy.apply(this,arguments);};
})(typeof window!=='undefined'?window:globalThis);

/* AHAKO 8-C-6A: non-destructive text effect target geometry. */
;(function(global){
  'use strict';
  const P=global.ScenePlayerCore?.prototype;if(!P)return;
  const modes=new Set(['text','subtext','word','character','bubbleText','bubbleFrame','bubbleAll']);
  function normalize(raw){
    if(!raw||!modes.has(raw.kind))return null;
    const query=typeof raw.query==='string'?raw.query.slice(0,200):'';
    if((raw.kind==='word'||raw.kind==='character')&&!query)return null;
    if(raw.kind==='character'){
      const count=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(query)].length:Array.from(query).length;
      if(count!==1)return null;
    }
    return {kind:raw.kind,query,occurrence:Math.max(1,Math.min(999,Math.floor(Number(raw.occurrence)||1)))};
  }
  function visible(el,retained=null){if(!el||!el.isConnected)return false;for(let n=el;n&&n.nodeType===1;n=n.parentElement){if(n.hidden)return false;const s=getComputedStyle(n);if(s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse'||(Number(s.opacity)===0&&n!==retained))return false;}return true;}
  function rect(r){return {x:r.left,y:r.top,width:r.width,height:r.height};}
  function bounds(rs){if(!rs.length)return null;const x=Math.min(...rs.map(r=>r.x)),y=Math.min(...rs.map(r=>r.y));return {x,y,width:Math.max(...rs.map(r=>r.x+r.width))-x,height:Math.max(...rs.map(r=>r.y+r.height))-y};}
  function pieces(root){
    const walker=root.ownerDocument.createTreeWalker(root,NodeFilter.SHOW_TEXT);const list=[];let n,offset=0;
    while((n=walker.nextNode())){
      if(!n.data||n.parentElement?.closest('rt,rp,.sp-typing-cursor,table,.sp-link-card,[aria-hidden="true"]'))continue;
      // Keep hidden typewriter characters in offsets, but never return their geometry until revealed.
      list.push({node:n,start:offset,end:offset+n.length});offset+=n.length;
    }
    return list;
  }
  function locate(article,raw,retained=null){
    const spec=normalize(raw);if(!spec)return {status:'invalid',rects:[],bounds:null};
    const fail=status=>({status,rects:[],bounds:null,spec});
    if(!article||!article.isConnected||article.classList.contains('is-disappeared'))return fail('not-mounted');
    const main=article.querySelector(':scope > .sp-text, :scope > .sp-handdrawn-frame > .sp-text, .sp-chat-bubble > .sp-text, .sp-web-board-text');
    const bubble=main?.closest('.sp-handdrawn-frame,.sp-chat-bubble');
    const target=spec.kind==='subtext'?article.querySelector(':scope > .sp-subtext'):spec.kind==='bubbleFrame'||spec.kind==='bubbleAll'?bubble:main;
    if(!target||(spec.kind==='bubbleText'&&!bubble))return fail('not-found');
    if(!visible(target,retained))return fail('not-visible');
    let rs=[],ranges=[];
    if(spec.kind==='bubbleAll'||spec.kind==='bubbleFrame'){
      const el=spec.kind==='bubbleFrame'?(target.querySelector(':scope > .sp-handdrawn-frame-svg')||target):target;
      rs=[rect(el.getBoundingClientRect())];
    }else{
      const ps=pieces(target),str=ps.map(p=>p.node.data).join('');let from=0,to=str.length;
      if(spec.kind==='word'||spec.kind==='character'){
        let pos=-1;for(let i=0;i<spec.occurrence;i++){pos=str.indexOf(spec.query,pos<0?0:pos+spec.query.length);if(pos<0)return fail('not-found');}from=pos;to=pos+spec.query.length;
      }
      for(const p of ps){if(p.end<=from||p.start>=to||!visible(p.node.parentElement,retained))continue;
        const r=target.ownerDocument.createRange();r.setStart(p.node,Math.max(0,from-p.start));r.setEnd(p.node,Math.min(p.node.length,to-p.start));ranges.push(r);for(const q of r.getClientRects()){if(q.width>0&&q.height>0)rs.push(rect(q));if(rs.length>=256)break;}if(rs.length>=256)break;
      }
    }
    rs=rs.filter(r=>r.width>0&&r.height>0);if(!rs.length)return fail('not-visible');
    return {status:'ok',spec,element:target,article,ranges,rects:rs,bounds:bounds(rs)};
  }
  P.resolveTextEffectTarget=function(spec,sceneId){
    const root=this.els?.scenes;if(!root)return {status:'not-mounted',rects:[],bounds:null};
    const id=sceneId??this.document?.scenes?.[this.index]?.id;
    const articles=[...root.querySelectorAll('.sp-scene[data-scene-id]')];
    const article=id==null?articles.find(a=>a.classList.contains('is-active')):articles.find(a=>a.dataset.sceneId===String(id)&&a.classList.contains('is-active'))||articles.find(a=>a.dataset.sceneId===String(id));
    return locate(article,spec);
  };
  P.resolveTextEffectTargets=function(sceneId){const scene=this.document?.scenes?.find(s=>s.id===(sceneId??this.document?.scenes?.[this.index]?.id));return (Array.isArray(scene?.presentation?.textEffectTargets)?scene.presentation.textEffectTargets:[]).slice(0,8).map(s=>this.resolveTextEffectTarget(s,scene?.id));};
  global.AhakoTextEffectCore=Object.freeze({version:1,normalize,locate});
})(typeof window!=='undefined'?window:globalThis);

/* AHAKO 8-C-6A-2: text-attached aura; geometry comes from Text Effect Core. */
;(function(global){
 'use strict';
 const P=global.ScenePlayerCore?.prototype;if(!P)return;
 const palettes={heal:'#83e7b4',dark:'#a56ad8',fire:'#ff884d',ice:'#85cfff',electric:'#eed779',love:'#f5a8cb',poison:'#a2c85b',pressure:'#ac9caf'};
 const modes=new Set(['outline','outer','rise','pulse','radiate','ink']);
 const num=(v,d,a,b)=>v==null||v===''||!Number.isFinite(Number(v))?d:Math.max(a,Math.min(b,Number(v)));
 function normalize(a){if(!a||!a.enabled)return null;const preset=Object.hasOwn(palettes,a.preset)?a.preset:'heal';return {enabled:true,preset,mode:modes.has(a.mode)?a.mode:'outline',style:['classic','ink','neon','soft'].includes(a.style)?a.style:'classic',color:/^#[0-9a-f]{6}$/i.test(a.color||'')?a.color:palettes[preset],strength:num(a.strength,65,0,100),spread:num(a.spread,12,1,50),speed:num(a.speed,100,1,300),delay:num(a.delay,0,0,30),duration:num(a.duration,0,0,120)};}
 global.AhakoTextAura=Object.freeze({normalize,palettes});
 let serial=0;
 function clearHighlights(s){for(const name of s.names)global.CSS?.highlights?.delete(name);s.names.clear();s.style.textContent='';}
 function stop(p){const s=p._ahTextAura;if(!s)return;cancelAnimationFrame(s.raf);clearHighlights(s);s.canvas.remove();s.style.remove();p._ahTextAura=null;}
 function start(p){stop(p);const stage=p.els?.stage,scene=p.document?.scenes?.[p.index];if(!stage||!scene||p._audioRenderMode==='cover')return;
 const now=performance.now(), scenes=p.document.scenes, index=p.index;
 // Retain clocks only during forward navigation; restart on PAST/replay.
 let clocks=p._ahAuraClocks;if(!clocks||clocks.doc!==p.document||index<clocks.index||index>clocks.index+1){clocks={doc:p.document,index,times:new Map()};p._ahAuraClocks=clocks;}
 clocks.index=index;const mounted=new Set([...p.els.scenes.querySelectorAll('.sp-scene[data-scene-id]')].filter(el=>!el.classList.contains('is-disappeared')).map(el=>el.dataset.sceneId));
 const entries=[];for(const sc of scenes.slice(0,index+1)){const key=String(sc.id);if(sc!==scene&&!mounted.has(key))continue;if(sc===scene||!clocks.times.has(key))clocks.times.set(key,now);const born=clocks.times.get(key);for(const target of (sc.presentation?.textEffectTargets||[]).slice(0,8)){const a=normalize(target.aura);if(!a||!a.strength)continue;entries.push({target,a,sceneId:sc.id,born});}}
 for(const key of clocks.times.keys())if(!mounted.has(key)&&key!==String(scene.id))clocks.times.delete(key);if(!entries.length)return;
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');canvas.className='sp-text-aura-layer';canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;';stage.append(canvas);
 const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return;}const style=document.createElement('style');document.head.append(style);
 const s={canvas,style,names:new Set(),raf:0,id:++serial,scene,start:performance.now(),last:-Infinity,geometry:[],geometryAt:-Infinity};p._ahTextAura=s;
 const reduced=global.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 function tick(now){if(p._ahTextAura!==s)return;if(p.destroyed||p.document?.scenes?.[p.index]!==scene||!stage.isConnected||!canvas.isConnected||p.ended){stop(p);return;}
 if(now-s.last<1000/24){s.raf=requestAnimationFrame(tick);return;}s.last=now;
 const age=e=>(now-e.born)/1000;const shown=entries.filter(e=>age(e)>=e.a.delay&&(!e.a.duration||age(e)<e.a.delay+e.a.duration));
 if(!shown.length&&entries.every(e=>e.a.duration&&age(e)>=e.a.delay+e.a.duration)){stop(p);return;}
 const stageRect=stage.getBoundingClientRect(),w=stage.clientWidth,h=stage.clientHeight;
 if(!w||!h||!stageRect.width||!stageRect.height||p.els.cover?.hidden===false||p.els.ending?.hidden===false||document.hidden){ctx.clearRect(0,0,canvas.width,canvas.height);clearHighlights(s);s.geometryAt=-Infinity;s.raf=requestAnimationFrame(tick);return;}
 const scale=Math.min(1,640/Math.max(w,h));const cw=Math.max(1,Math.round(w*scale)),ch=Math.max(1,Math.round(h*scale));if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}
 ctx.setTransform(cw/w,0,0,ch/h,0,0);ctx.clearRect(0,0,w,h);
 // Re-resolve on a bounded cadence, so typewriter reveal, layout and motion are followed.
 if(now-s.geometryAt>=80){s.geometryAt=now;clearHighlights(s);s.geometry=shown.map((e,i)=>{let f=p.resolveTextEffectTarget(e.target,e.sceneId);if(f.status!=='ok')f=p.resolveTextRecoveryTarget?.({...e.target,sceneId:e.sceneId},e.sceneId)||f;if(f.status!=='ok')return null;const name=`ahako-aura-${s.id}-${i}`;const a=e.a;let glyph=false;const impact=p._ahTextCast;const active=[...(impact?.impacts||[]),...(impact?.held||[])];const item=active.flatMap(v=>[v,...(v.recoveryItems||[])]).find(v=>v.f.element===f.element&&v.splitNodes?.length);if(item?.splitNodes?.length){f.rects=item.splitNodes.filter(el=>el.isConnected&&Number(getComputedStyle(el).opacity)>.01).map(el=>{const r=el.getBoundingClientRect(),src=item.splitSource?.getBoundingClientRect();if(!src)return {x:r.x,y:r.y,width:r.width,height:r.height};return {x:r.left+f.bounds.x-src.left,y:r.top+f.bounds.y-src.top,width:f.bounds.width,height:f.bounds.height};});return {e,f,glyph:false};}if(Number(getComputedStyle(f.element).opacity)<.01)return null;
 if(['outline','pulse','ink'].includes(a.mode)&&f.ranges?.length&&global.CSS?.highlights&&typeof global.Highlight==='function'){
 try{global.CSS.highlights.set(name,new global.Highlight(...f.ranges));s.names.add(name);const blur=Math.max(2,a.spread*.65),alpha=Math.round(a.strength*2.55).toString(16).padStart(2,'0');const c=a.color+alpha;const shadow=a.style==='ink'?`1px 0 ${c},-1px 0 ${c},0 1px ${c},0 -1px ${c}`:a.style==='neon'?`0 0 2px ${c},0 0 ${blur}px ${c},0 0 ${blur*2}px ${c}`:a.style==='soft'?`0 0 ${blur*1.7}px ${a.color}66,0 0 ${blur*3}px ${a.color}33`:`0 0 ${blur}px ${c},0 0 ${blur*2}px ${c}`;s.style.textContent+=`::highlight(${name}){text-shadow:${shadow};}\n`;glyph=true;}catch(_){}
 }
 return {e,f,glyph};}).filter(Boolean);}
 const sx=w/stageRect.width,sy=h/stageRect.height;
 for(const {e,f,glyph} of s.geometry){const a=e.a,elapsed=age(e);if(!shown.includes(e))continue;const t=reduced?0:(elapsed-a.delay)*a.speed/100;const pulse=a.mode==='pulse'?(.65+.35*Math.sin(t*3.2)):(.88+.12*Math.sin(t*2));const fade=Math.min(1,Math.max(0,(elapsed-a.delay)/.18));const strength=a.strength/100*pulse*fade;
 const rs=f.rects.slice(0,64);for(let j=0;j<rs.length;j++){const r=rs[j],x=(r.x-stageRect.left)*sx,y=(r.y-stageRect.top)*sy,rw=r.width*sx,rh=r.height*sy;if(rw<=0||rh<=0)continue;
 const spread=a.spread;const perimeter=2*(rw+rh),count=Math.min(28,Math.max(4,Math.ceil(perimeter/Math.max(12,spread*1.5))));
 // Soft, sparse contour light rather than a solid rectangle behind the words.
 for(let k=0;k<count;k++){const d=k/count*perimeter;let px=x,py=y;if(d<rw)px+=d;else if(d<rw+rh){px+=rw;py+=d-rw;}else if(d<2*rw+rh){px+=2*rw+rh-d;py+=rh;}else py+=perimeter-d;
 const phase=k*2.399+j*1.7;const drift=Math.sin(t*1.9+phase)*spread*.22;let radius=spread*(.7+.3*Math.sin(phase+t));let alpha=strength*(glyph ? .045 : .13);
 if(a.mode==='rise'){const q=((k*.618+t*.45)%1+1)%1;py=y+rh*(1-q)-q*spread*2;px=x+rw*((k*.381)%1)+drift;radius=spread*(.35+q*.6);alpha=strength*.22*(1-q);}
 else if(a.mode==='radiate'){const q=((k*.618+t*.5)%1+1)%1;px+=Math.sign(px-x-rw/2)*q*spread*2;py+=Math.sign(py-y-rh/2)*q*spread*2;radius=spread*.55;alpha=strength*.23*(1-q);}
 else if(a.mode==='ink'){px+=drift;py+=Math.cos(phase+t)*spread*.4;radius=spread*1.15;alpha=strength*.13;}
 else if(a.mode==='outer'){px+=Math.sign(px-x-rw/2)*spread*.55;py+=Math.sign(py-y-rh/2)*spread*.55;alpha=strength*.20;}
 if(a.style==='ink'){ctx.globalAlpha=Math.min(1,alpha*2.4);ctx.fillStyle=a.color;ctx.beginPath();ctx.ellipse(px,py,Math.max(.7,radius*.25),Math.max(.7,radius*.14),phase,0,Math.PI*2);ctx.fill();}else if(a.style==='neon'){ctx.save();ctx.globalAlpha=Math.min(1,alpha*2);ctx.strokeStyle=a.color;ctx.shadowColor=a.color;ctx.shadowBlur=Math.min(12,radius);ctx.lineWidth=Math.max(.7,spread*.09);ctx.beginPath();ctx.arc(px,py,Math.max(1,radius*.33),0,Math.PI*2);ctx.stroke();ctx.restore();}else{if(a.style==='soft'){radius*=1.65;alpha*=.55;}const g=ctx.createRadialGradient(px,py,0,px,py,Math.max(1,radius));g.addColorStop(0,a.color);g.addColorStop(1,a.color+'00');ctx.globalAlpha=Math.max(0,Math.min(1,alpha));ctx.fillStyle=g;ctx.fillRect(px-radius,py-radius,radius*2,radius*2);}
 if((a.mode==='rise'||a.mode==='radiate')&&k%3===0){ctx.globalAlpha=Math.max(0,alpha*2);ctx.fillStyle=a.color;ctx.beginPath();ctx.arc(px,py,Math.max(.7,spread*.07),0,Math.PI*2);ctx.fill();}
 }
 }
 }ctx.globalAlpha=1;s.raf=requestAnimationFrame(tick);
 }s.raf=requestAnimationFrame(tick);
 }
 const render=P._render;P._render=function(){stop(this);const result=render.apply(this,arguments);start(this);return result;};
 for(const key of ['destroy','finish','showCover']){const old=P[key];if(typeof old==='function')P[key]=function(){stop(this);this._ahAuraClocks=null;const r=old.apply(this,arguments);stop(this);this._ahAuraClocks=null;return r;};}
})(typeof window!=='undefined'?window:globalThis);
/* 8-C-6A-3: Cast, non-destructive source-attached emission. */
;(function(g){
 'use strict';const P=g.ScenePlayerCore?.prototype;if(!P)return;
 const n=(v,d,l,h)=>v==null||v===''||!Number.isFinite(Number(v))?d:Math.max(l,Math.min(h,Number(v)));
 const modes=['release','shoot','transfer','fizzle'];
 function normalizeDestination(raw){const d=g.AhakoTextEffectCore.normalize(raw);if(!d)return null; if(typeof raw.sceneId==='string'&&raw.sceneId)d.sceneId=raw.sceneId;return d;}
 function normalize(c){if(!c?.enabled)return null;return {enabled:true,mode:modes.includes(c.mode)?c.mode:'release',form:['orb','slash','strike','beam','lightning','stream','ring','instant','text'].includes(c.form)?c.form:'orb',style:['classic','ink','neon','soft'].includes(c.style)?c.style:'classic',label:typeof c.label==='string'?c.label.slice(0,24):'',color:/^#[0-9a-f]{6}$/i.test(c.color||'')?c.color:'#83e7b4',strength:n(c.strength,65,0,100),size:n(c.size,12,1,80),angle:n(c.angle,0,-180,180),distance:n(c.distance,35,0,100),charge:n(c.charge,.2,0,5),duration:n(c.duration,.6,.1,10),delay:n(c.delay,0,0,30),destination:normalizeDestination(c.destination)};}
 g.AhakoTextCast=Object.freeze({normalize});
 // 8-C-6A-4: non-destructive impact, bound to the actual Cast arrival.
 function normalizeImpact(v){if(!v?.enabled)return null;return {enabled:true,style:['classic','ink','neon','soft'].includes(v.style)?v.style:'classic',trigger:v.trigger==='arrival'?'arrival':'self',mode:['shake','elastic','flash','recoil','compress','stretch','split','burn','float','flow','sink','freeze','crack','erode','absorb','recover','shatter','melt','liquefy','evaporate','wind','gravityField','vortex','attract','repel','tornado','turbulence','warp','spaceStretch','teleport','fieldRelease'].includes(v.mode)?v.mode:'shake',strength:n(v.strength,65,0,100),duration:n(v.duration,.45,.1,5),delay:n(v.delay,0,0,30),color:/^#[0-9a-f]{6}$/i.test(v.color||'')?v.color:'#83e7b4',axis:['legacy','horizontal','vertical','both'].includes(v.axis)?v.axis:'legacy',cycles:Math.round(n(v.cycles,0,0,12)),amplitude:n(v.amplitude,100,0,250),glow:n(v.glow,100,0,100),cutAngle:n(v.cutAngle,-30,-180,180),cutHold:n(v.cutHold,.15,0,0.8),motion:v.mode==='recover'?'none':['none','fly','fall','tumble','bounce'].includes(v.motion)?v.motion:'none',end:v.mode==='recover'?'restore':['restore','stay','fade','hide'].includes(v.end)?v.end:'restore',moveAngle:n(v.moveAngle,0,-180,180),moveDistance:n(v.moveDistance,35,0,200),moveSpeed:n(v.moveSpeed,100,1,500),moveEase:n(v.moveEase,0,-100,100),gravity:n(v.gravity,100,0,300),rotation:n(v.rotation,0,-1080,1080),bounces:Math.round(n(v.bounces,2,0,10)),bounceStrength:n(v.bounceStrength,50,0,100),moveHold:n(v.moveHold,0,0,10),moveDuration:n(v.moveDuration,.8,.1,10),piece:['both','a','b'].includes(v.piece)?v.piece:'both',pieceDirection:v.pieceDirection==='opposite'?'opposite':'same',positionMode:['fixed','untilRecovery'].includes(v.positionMode)?v.positionMode:'follow',fieldScope:['wind','gravityField','vortex','attract','repel','tornado','turbulence','warp','spaceStretch','teleport','fieldRelease'].includes(v.mode)&&['visible','radius'].includes(v.fieldScope)?v.fieldScope:'single',fieldRadius:n(v.fieldRadius,40,5,200),fieldCenter:v.fieldCenter==='point'?'point':'target',fieldX:n(v.fieldX,50,0,100),fieldY:n(v.fieldY,50,0,100),fieldEnd:v.fieldEnd==='stay'?'stay':'restore'};}
 // 8-C-6B-1: reusable damped deformation, without modifying original DOM layout.
 function impactFrames(i,bounds){
 const k=i.strength/100, px=Math.min(28,Math.max(5,bounds.height*.22))*k;
 if(i.axis==='legacy'&&i.cycles===0&&i.amplitude===100&&!['compress','stretch'].includes(i.mode))return i.mode==='elastic'?[{scale:'1 1'},{scale:`${1+k*.35} ${1-k*.32}`,offset:.22},{scale:`${1-k*.12} ${1+k*.15}`,offset:.55},{scale:'1 1'}]:i.mode==='recoil'?[{translate:'0px 0px'},{translate:`${px}px ${-px*.5}px`,offset:.22},{translate:`${-px*.25}px 0px`,offset:.65},{translate:'0px 0px'}]:[{translate:'0px 0px'},{translate:`${-px}px 0px`,offset:.15},{translate:`${px}px ${px*.2}px`,offset:.32},{translate:`${-px*.5}px 0px`,offset:.52},{translate:`${px*.2}px 0px`,offset:.75},{translate:'0px 0px'}];
 const axis=i.axis==='legacy'?'horizontal':i.axis, cycles=i.cycles|| (i.mode==='shake'?3:i.mode==='elastic'?2:1), count=Math.max(16,cycles*8), a=k*i.amplitude/100;
 const frames=[];for(let j=0;j<=count;j++){const t=j/count;const envelope=(1-t)**1.5;const wave=j===0||j===count?0:Math.sin(2*Math.PI*cycles*t)*envelope;
 if(i.mode==='shake'||i.mode==='recoil'){const v=(i.mode==='shake'?wave:Math.sin(Math.PI*t)*envelope)*px*i.amplitude/100;frames.push({offset:t,translate:`${axis==='vertical'?0:v}px ${axis==='horizontal'?0:axis==='both'?v*.7:v}px`});}
 else{const v=i.mode==='elastic'?wave:Math.sin(Math.PI*t)*envelope*(i.mode==='compress'?-1:1);const d=v*a*.75;const primary=Math.max(.12,1+d),secondary=Math.max(.12,1-d*.55);frames.push({offset:t,scale:axis==='vertical'?`${secondary} ${primary}`:axis==='both'?`${primary} ${primary}`:`${primary} ${secondary}`});}}
 return frames;
 }
 // 8-C-6C-1: one authoritative retained material state per full target.
 function materialState(i){return ['freeze','crack'].includes(i?.mode)?'ice':i?.mode==='liquefy'&&i.end==='stay'?'liquid':'normal';}
 function replacesState(i,target){return !!i&&!(i.fieldEnd==='stay'&&['wind','gravityField','vortex'].includes(i.mode))&&!['attract','repel','tornado','turbulence','warp','spaceStretch','teleport','fieldRelease'].includes(i.mode)&&i.strength>0&&!['word','character'].includes(target?.kind)&&!(i.mode==='flash'&&i.motion==='none'&&i.end==='restore'&&i.positionMode==='follow');}
 g.AhakoTextImpact=Object.freeze({normalize:normalizeImpact,frames:impactFrames,motionFrames,materialState,replacesState,materialReaction,spatialFrames,fieldMobility});
 // 8-C-6B-2: visual-only split, clipped duplicate halves; originals restored on every exit.
 function splitPolygons(w,h,angle,cx=w/2,cy=h/2){const a=angle*Math.PI/180,nx=-Math.sin(a),ny=Math.cos(a);const points=[[0,0],[w,0],[w,h],[0,h]];return [1,-1].map(sign=>{const out=[];const d=p=>sign*(nx*(p[0]-cx)+ny*(p[1]-cy));for(let j=0;j<4;j++){const p=points[j],q=points[(j+1)%4],dp=d(p),dq=d(q);if(dp>=0)out.push(p);if((dp<0)!==(dq<0)){const k=dp/(dp-dq);out.push([p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]);}}return 'polygon('+out.map(p=>`${p[0]/w*100}% ${p[1]/h*100}%`).join(',')+')';});}
 // 8-C-6B-3: staged motion with bounded keyframes and explicit terminal state.
 function motionFrames(i,base,dx=0,dy=0,piece=-1){
 const active=piece<0||i.piece==='both'||(i.piece==='a'?piece===0:piece===1),sign=piece===1&&i.piece==='both'&&i.pieceDirection==='opposite'&&i.motion==='fly'?-1:1;
 const frames=[],total=i.duration+i.moveHold+(i.motion==='none'?0:i.moveDuration),start=i.duration/total,hold=(i.duration+i.moveHold)/total;
 const add=(offset,x,y,rot,alpha=1)=>frames.push({offset,transform:`translate(${x}px,${y}px) rotate(${rot}deg)`,opacity:alpha});
 add(0,0,0,0);if(piece>=0){add(start*i.cutHold,0,0,0);add(start,dx,dy,0);}else add(start,0,0,0);
 if(hold>start)add(hold,dx,dy,0);
 const a=i.moveAngle*Math.PI/180,d=base*i.moveDistance/100*i.strength/100,finish=i.end==='restore'?.85:1;
 if(i.motion!=='none')for(let j=1;j<=40;j++){const t=j/40,q=Math.min(1,t/finish),v=Math.pow(q,Math.max(.1,Math.pow(2,i.moveEase/100)*100/i.moveSpeed)),travel=v,gravity=i.gravity/100;let x=0,y=0;
 if(i.motion==='fly'){x=Math.cos(a)*d*travel;y=Math.sin(a)*d*travel+gravity*d*.25*travel*travel;}else {y=d*travel*travel*gravity;if(i.motion==='bounce'){y=d*travel-Math.abs(Math.sin(travel*Math.PI*i.bounces))*d*i.bounceStrength/100*(1-travel);}}
 const back=i.end==='restore'&&t>finish?(1-t)/(1-finish):1;const alpha=i.end==='fade'?1-t:i.end==='hide'&&j===40?0:1;
 add(hold+(1-hold)*t,(dx+(active?x*sign:0))*back,(dy+(active?y*sign:0))*back,(active?(i.rotation||(i.motion==='tumble'?90:0))*q*sign:0)*back,alpha);}
 else if(i.end==='restore')add(1,0,0,0);else add(1,dx,dy,0,['fade','hide'].includes(i.end)?0:1);
 return frames;
 }
 // 8-C-6B-8D: keep stage-relative scene anchors separate from reading layout.
 function restoreSpaceStyles(space){if(!space)return;for(const [a,v] of space.applied){a.style.translate=v.translate;}space.applied.clear();}
 function resetSpace(p,all=false){const old=p._ahSpace;restoreSpaceStyles(old);if(all||!old||old.doc!==p.document){p._ahSpace={doc:p.document,index:p.index,records:new Map(),applied:new Map()};return p._ahSpace;}if(p.index<old.index)for(const [k,v] of old.records)if(v.index>=p.index)old.records.delete(k);old.index=p.index;for(const v of old.records.values())v.active=v.policy==='fixed'&&v.index<p.index;return old;}
 function spaceAnchor(p,a){const stage=p.els.stage,r=stage.getBoundingClientRect(),b=a.getBoundingClientRect();if(!r.width||!r.height)return null;let dx=0,dy=0;try{const final=new DOMMatrixReadOnly(a.style.transform||'none'),current=new DOMMatrixReadOnly(getComputedStyle(a).transform==='none'?'':getComputedStyle(a).transform);dx=(final.m41-current.m41)*r.width/stage.clientWidth;dy=(final.m42-current.m42)*r.height/stage.clientHeight;}catch(_){}return {x:(b.left+dx-r.left)/r.width,y:(b.top+dy-r.top)/r.height};}
 // Record the last displayed position immediately before layout changes on Next.
 function captureSpaceBeforeRender(p){const space=p._ahSpace,stage=p.els?.stage;if(!space||space.doc!==p.document||p.index<=space.index||!stage)return;const r=stage.getBoundingClientRect();if(!r.width||!r.height)return;for(const a of p.els.scenes.querySelectorAll('.sp-scene[data-scene-id]')){const pin=space.records.get(String(a.dataset.sceneId));if(!pin?.active||pin.index!==space.index||p._ahTextCast?.fieldPins?.has(a)||a.classList.contains('is-disappeared'))continue;const b=a.getBoundingClientRect();pin.x=(b.left-r.left)/r.width;pin.y=(b.top-r.top)/r.height;}}
 function setSpace(s,f,i,index){if(!f.article||['word','character'].includes(f.spec?.kind)||i.mode==='recover')return;const space=s.space,key=String(f.article.dataset.sceneId);if(i.positionMode==='follow'){const old=space.records.get(key);if(old)old.active=false;return;}let pin=space.records.get(key);if(!pin||pin.index!==index||pin.policy!==i.positionMode||index===s.p.index){const anchor=spaceAnchor(s.p,f.article);if(!anchor)return;pin={...anchor,index,policy:i.positionMode,active:true};space.records.set(key,pin);}pin.active=true;}
 function syncSpace(s){const p=s.p,space=s.space;if(!space.records.size&&!space.applied.size)return;const stage=p.els.stage,r=stage.getBoundingClientRect();if(!r.width||!r.height)return;const sx=stage.clientWidth/r.width,sy=stage.clientHeight/r.height;const mounted=new Map([...p.els.scenes.querySelectorAll('.sp-scene[data-scene-id]')].filter(a=>!a.classList.contains('is-disappeared')&&!a.classList.contains('sp-layout-leaving')).map(a=>[String(a.dataset.sceneId),a]));for(const [a,v] of space.applied){const pin=space.records.get(String(a.dataset.sceneId));if(!pin?.active||mounted.get(String(a.dataset.sceneId))!==a){a.style.translate=v.translate;space.applied.delete(a);}}
  for(const [key,pin] of space.records){const a=mounted.get(key);if(!pin.active)continue;if(!a){if(pin.index<p.index)pin.active=false;continue;}if(pin.index>=p.index||s.fieldPins?.has(a)||s.fields?.some(v=>v.article===a))continue;let v=space.applied.get(a);if(!v){v={translate:a.style.translate,x:0,y:0};space.applied.set(a,v);}const b=a.getBoundingClientRect(),x=v.x+(r.left+pin.x*r.width-b.left)*sx,y=v.y+(r.top+pin.y*r.height-b.top)*sy;if(Math.abs(x-v.x)>.05||Math.abs(y-v.y)>.05||!a.style.translate){v.x=x;v.y=y;a.style.translate=`${x}px ${y}px`;}}
 }
 function releaseSpace(s,f){const pin=s.space.records.get(String(f.article?.dataset.sceneId));if(pin?.policy==='untilRecovery'){pin.active=false;syncSpace(s);}}
 // Geometry is sampled from the living DOM, even when an original is hidden by a split.
 function refreshGeometry(f){if(!f?.element?.isConnected)return;let rs=[];if(f.ranges?.length){for(const range of f.ranges){try{for(const r of range.getClientRects())if(r.width>0&&r.height>0)rs.push({x:r.left,y:r.top,width:r.width,height:r.height});}catch(_){}}}else{const el=f.spec?.kind==='bubbleFrame'?(f.element.querySelector(':scope > .sp-handdrawn-frame-svg')||f.element):f.element;const r=el.getBoundingClientRect();if(r.width>0&&r.height>0)rs=[{x:r.left,y:r.top,width:r.width,height:r.height}];}if(!rs.length)return;f.rects=rs;const x=Math.min(...rs.map(r=>r.x)),y=Math.min(...rs.map(r=>r.y));f.bounds={x,y,width:Math.max(...rs.map(r=>r.x+r.width))-x,height:Math.max(...rs.map(r=>r.y+r.height))-y};}
 function syncItem(s,item){refreshGeometry(item.f);if(item.splitSource?.isConnected&&item.splitNodes?.length){const stage=s.canvas.parentElement,r=stage.getBoundingClientRect(),b=item.splitSource.getBoundingClientRect();if(r.width&&r.height){const sx=stage.clientWidth/r.width,sy=stage.clientHeight/r.height;for(const node of item.splitNodes){node.style.setProperty('left',`${(b.left-r.left)*sx}px`,'important');node.style.setProperty('top',`${(b.top-r.top)*sy}px`,'important');}}}for(const prior of item.recoveryItems||[])syncItem(s,prior);}
 function cleanImpact(item){item.iceNode?.remove();for(const prior of item.recoveryItems||[])cleanImpact(prior);item.anim?.cancel();for(const a of item.splitAnims||[])a.cancel();for(const el of item.splitNodes||[])el.remove();}
 // 8-C-6C-2: partition the actual target into twelve triangular fragments.
 function makeShatter(s,item,el){
  const stage=s.canvas.parentElement,r=stage.getBoundingClientRect(),b=el.getBoundingClientRect(),i=item.i;
  if(!r.width||!r.height||!b.width||!b.height||!el.animate)return;
  const sx=stage.clientWidth/r.width,sy=stage.clientHeight/r.height,w=b.width*sx,h=b.height*sy,f=item.f.bounds;
  const pad=item.iceColor?Math.min(5,f.height*.12):0;
  const x0=Math.max(0,(f.x-b.left)*sx-pad),y0=Math.max(0,(f.y-b.top)*sy-pad),x1=Math.min(w,(f.x+f.width-b.left)*sx+pad),y1=Math.min(h,(f.y+f.height-b.top)*sy+pad);
  if(x1<=x0||y1<=y0)return;
  const cx=(x0+x1)/2,cy=(y0+y1)/2,span=Math.min(stage.clientWidth,stage.clientHeight),power=i.strength/100;
  const dist=span*i.moveDistance/100*power*i.amplitude/100,initial=Number(getComputedStyle(el).opacity);
  const src=[el,...el.querySelectorAll('*')],template=el.cloneNode(true),dst=[template,...template.querySelectorAll('*')];
  for(let j=0;j<src.length;j++){const cs=getComputedStyle(src[j]);for(const prop of cs)try{dst[j].style.setProperty(prop,cs.getPropertyValue(prop));}catch(_){}dst[j].removeAttribute('id');dst[j].style.setProperty('animation','none','important');dst[j].style.setProperty('transition','none','important');}
  if(item.iceColor){const ice=document.createElement('span');ice.style.cssText=`position:absolute;left:${x0}px;top:${y0}px;width:${x1-x0}px;height:${y1-y0}px;box-sizing:border-box;background:${item.iceColor}${i.style==='ink'?'09':i.style==='soft'?'38':'26'};border:${i.style==='ink'||i.style==='neon'?2:1}px solid ${item.iceColor};${i.style==='neon'?`box-shadow:inset 0 0 6px ${item.iceColor};`:''}pointer-events:none`;template.append(ice);}
  item.splitNodes=[];item.splitAnims=[];item.splitSource=el;
  try{for(let row=0;row<2;row++)for(let col=0;col<3;col++)for(let half=0;half<2;half++){
   const k=(row*3+col)*2+half,xa=x0+(x1-x0)*col/3,xb=x0+(x1-x0)*(col+1)/3,ya=y0+(y1-y0)*row/2,yb=y0+(y1-y0)*(row+1)/2;
   const pts=(row+col)%2?(half?[[xa,ya],[xb,ya],[xa,yb]]:[[xb,ya],[xb,yb],[xa,yb]]):(half?[[xa,ya],[xb,yb],[xa,yb]]:[[xa,ya],[xb,ya],[xb,yb]]);
   const px=pts.reduce((a,v)=>a+v[0],0)/3,py=pts.reduce((a,v)=>a+v[1],0)/3,angle=Math.atan2(py-cy,px-cx)+Math.sin(k*9)*.32;
   const copy=template.cloneNode(true);copy.setAttribute('aria-hidden','true');copy.inert=true;copy.dataset.ahShatter='1';
   const styles={position:'absolute',left:`${(b.left-r.left)*sx}px`,top:`${(b.top-r.top)*sy}px`,width:`${w}px`,height:`${h}px`,margin:'0',transform:'none',translate:'none',rotate:'none',scale:'none','box-sizing':'border-box','max-width':'none','max-height':'none','min-width':'0','min-height':'0','pointer-events':'none','z-index':'6','clip-path':'polygon('+pts.map(v=>`${v[0]/w*100}% ${v[1]/h*100}%`).join(',')+')','transform-origin':`${px}px ${py}px`,opacity:String(initial)};
   for(const [key,value] of Object.entries(styles))copy.style.setProperty(key,value,['transform','opacity'].includes(key)?'':'important');stage.append(copy);item.splitNodes.push(copy);
   const d=dist*(.45+(k%5)*.12),rot=(k%2?1:-1)*(i.rotation||85)*(.5+k%4*.2),frames=[];
   for(let j=0;j<=24;j++){const t=j/24,back=i.end==='restore'&&t>.75?(1-t)/.25:1,u=Math.min(1,t/(i.end==='restore'?.75:1)),q=(1-(1-u)**2)*back;
    const dx=Math.cos(angle)*d*q,dy=Math.sin(angle)*d*q+span*.13*i.gravity/100*power*u*u*back;
    frames.push({offset:t,transform:`translate(${dx}px,${dy}px) rotate(${rot*q}deg)`,opacity:initial*(i.end==='fade'?1-t:i.end==='hide'&&j===24?0:1)});}
   item.splitAnims.push(copy.animate(frames,{duration:item.duration*1000,fill:'both'}));
  }item.anim=el.animate([{opacity:0},{opacity:0}],{duration:item.duration*1000,fill:'both'});
  }catch(_){cleanImpact(item);item.splitNodes=[];item.splitAnims=[];}
 }
 // 8-C-6C-4: creative material rules; target declaration is independent of attack.
 const materialKinds=['normal','ice','stone','metal','rubber','glass','sand','liquid','smoke'];
 function declaredMaterial(p,f){return materialDeclaration(p,f)?.material||'normal';}
 function declaredPolicy(p,f){return materialDeclaration(p,f)?.reactionPolicy||'auto';}
 function materialDeclaration(p,f){
  if(!f?.article||['word','character'].includes(f.spec?.kind))return null;
  const scene=p.document?.scenes?.find(sc=>String(sc.id)===String(f.article.dataset.sceneId));
  const targets=(scene?.presentation?.textEffectTargets||[]).filter(t=>!['word','character'].includes(t.kind)&&(materialKinds.includes(t.material)&&t.material!=='normal'||['override','keep'].includes(t.reactionPolicy)));
  const exact=targets.find(t=>t.kind===f.spec?.kind);if(exact)return exact;
  for(const t of targets){const hit=g.AhakoTextEffectCore.locate(f.article,t,f.element);if(hit.status==='ok'&&hit.element===f.element)return t;}return null;
 }
 function materialReaction(i,prior,c,base='normal',policy='auto'){
  // Explicit recovery remains available even for a protected material.
  if(!i||!i.strength||i.mode==='recover')return i;
  if(policy==='keep')return {...i,mode:'flash',motion:'none',end:'restore',positionMode:'follow',moveHold:0};
  if(policy==='override')return i;
  if(!i||!i.strength||['recover','flash','freeze','crack','melt','liquefy','evaporate','absorb','erode','sink','float','flow','shatter'].includes(i.mode))return i;
  const m=prior&&['freeze','crack'].includes(prior.mode)?'ice':prior?.mode==='liquefy'&&prior.end==='stay'?'liquid':base;
  const cut=i.mode==='split',hit=['shake','recoil','compress'].includes(i.mode)&&i.motion==='none',heat=i.mode==='burn';
  if(m==='ice'&&heat)return i; // retained ice thaws before burn, as in C-3
  let mode=null,end=i.end;
  if((m==='ice'||m==='glass')&&(cut||hit&&(m==='glass'||['slash','strike'].includes(c?.form)))){mode='shatter';end=end==='restore'?'fade':end;}
  else if(m==='stone'&&(cut||hit)){mode='shatter';end=end==='restore'?'stay':end;}
  else if(m==='metal'&&hit){mode='compress';}
  else if(m==='rubber'&&hit){mode='elastic';end='restore';}
  else if(m==='rubber'&&heat){mode='liquefy';end='stay';}
  else if(m==='sand'&&(cut||hit)){mode='shatter';end=end==='restore'?'fade':end;}
  else if((m==='liquid'||m==='smoke')&&heat){mode='evaporate';end='hide';}
  else if((m==='liquid'||m==='smoke')&&(cut||hit)){mode='shatter';end='restore';}
  if(!mode)return i;
  return {...i,mode,end,motion:'none',moveDistance:Math.max(20,i.moveDistance),duration:Math.max(.45,i.duration)};
 }

 function makeSplit(s,item,el){const stage=s.canvas.parentElement,r=stage.getBoundingClientRect(),b=el.getBoundingClientRect();if(!r.width||!r.height||!b.width||!b.height||!el.animate)return;const sx=stage.clientWidth/r.width,sy=stage.clientHeight/r.height,w=b.width*sx,h=b.height*sy;if(!w||!h)return;
 const i=item.i,angle=i.cutAngle*Math.PI/180,move=Math.min(100,Math.max(8,Math.min(w,h)*.55))*i.strength/100*i.amplitude/100;const target=item.f.bounds,cx=Math.max(0,Math.min(w,(target.x+target.width/2-b.left)*sx)),cy=Math.max(0,Math.min(h,(target.y+target.height/2-b.top)*sy));const polygons=splitPolygons(w,h,i.cutAngle,cx,cy);item.splitNodes=[];item.splitAnims=[];item.splitSource=el;
 try{for(let k=0;k<2;k++){const copy=el.cloneNode(true),src=[el,...el.querySelectorAll('*')],dst=[copy,...copy.querySelectorAll('*')];for(let j=0;j<src.length;j++){const cs=getComputedStyle(src[j]);for(const prop of cs){try{dst[j].style.setProperty(prop,cs.getPropertyValue(prop));}catch(_){}}dst[j].removeAttribute('id');dst[j].style.setProperty('animation','none','important');dst[j].style.setProperty('transition','none','important');}copy.setAttribute('aria-hidden','true');copy.inert=true;const st=copy.style;for(const [key,value] of Object.entries({position:'absolute',left:`${(b.left-r.left)*sx}px`,top:`${(b.top-r.top)*sy}px`,width:`${w}px`,height:`${h}px`,margin:'0',transform:'none',translate:'none',rotate:'none',scale:'none','box-sizing':'border-box','max-width':'none','max-height':'none','min-width':'0','min-height':'0','pointer-events':'none','z-index':'6','clip-path':polygons[k],opacity:getComputedStyle(el).opacity}))st.setProperty(key,value,['transform','opacity'].includes(key)?'':'important');stage.append(copy);item.splitNodes.push(copy);const sign=k===0?1:-1,dx=-Math.sin(angle)*move*sign,dy=Math.cos(angle)*move*sign,hold=Math.min(.8,i.cutHold);item.splitAnims.push(copy.animate(item.extended?motionFrames(i,Math.min(stage.clientWidth,stage.clientHeight),dx,dy,k).map(f=>({...f,opacity:f.opacity*Number(getComputedStyle(el).opacity)})):[{transform:'translate(0px,0px)',offset:0},{transform:'translate(0px,0px)',offset:hold},{transform:`translate(${dx}px,${dy}px)`,offset:hold+(1-hold)*.35},{transform:`translate(${dx}px,${dy}px)`,offset:.88},{transform:'translate(0px,0px)',offset:1}],{duration:item.duration*1000,fill:'both'}));}item.anim=el.animate([{opacity:0},{opacity:0}],{duration:item.duration*1000,fill:item.extended&&i.end!=='restore'?'both':'none'});}catch(_){cleanImpact(item);}}
 // 8-C-6B-8: recover only the selected retained target; never edit source text.
 // Resolve by mounted Scene and original target identity, not by currently visible pixels.
 function retainedTarget(s,spec,sceneId){
  const wanted=g.AhakoTextEffectCore.normalize(spec);if(!wanted)return null;
  for(const item of [...s.held,...s.impacts].reverse()){
   const f=item.f;if(!f.element?.isConnected||!f.article?.isConnected||f.article.classList.contains('is-disappeared')||String(f.article.dataset.sceneId)!==String(sceneId)||item.i.mode==='recover')continue;
   const found=g.AhakoTextEffectCore.locate(f.article,wanted,f.element);
   if(found.status==='ok'&&found.element===f.element){return found;}
   if(f.spec?.kind===wanted.kind&&f.spec?.query===wanted.query&&f.spec?.occurrence===wanted.occurrence)return f;
  }return null;
 }
 function recoveryTarget(p,s,spec,sceneId,limit=p.index){
  const explicit=spec?.sceneId!=null, id=spec?.sceneId??sceneId;
  const lookup=k=>retainedTarget(s,spec,k)||p.resolveTextEffectTarget(spec,k);
  const normal=lookup(id);if(normal.status==='ok'||explicit)return normal;
  // A typed word with no Scene ID may target a unique earlier mounted Scene.
  const ids=[...new Set((p.document?.scenes||[]).slice(0,limit).map(sc=>String(sc.id)))];
  const matches=ids.map(lookup).filter(f=>f.status==='ok');return matches.length===1?matches[0]:normal;
 }
 P.resolveTextRecoveryTarget=function(spec,sceneId){const s=this._ahTextCast;return s?recoveryTarget(this,s,spec,sceneId):this.resolveTextEffectTarget(spec,sceneId);};
 function beginRecovery(s,i,f,now,reduced){
  const old=[...s.held,...s.impacts].filter(item=>item.f.element===f.element&&item.i.mode!=='recover');
  const duration=reduced?.1:i.duration;
  const item={f,i,start:now,duration,extended:false,anim:null,recoveryItems:old};
  s.held=s.held.filter(v=>!old.includes(v));s.impacts=s.impacts.filter(v=>!old.includes(v));
  item.reverseTracks=[];
  for(const prior of old){
   for(const a of [prior.anim,...(prior.splitAnims||[])]){
    if(!a)continue;try{const total=Number(a.effect.getComputedTiming().endTime),current=Math.max(0,Math.min(total,Number(a.currentTime)||0));
     a.pause();a.currentTime=current;
     if(a===prior.anim&&prior.splitNodes?.length)continue;
     if(Number.isFinite(current)&&current>0)item.reverseTracks.push({a,current});
    }catch(_){a.cancel();}
   }
  }
  if(reduced){for(const prior of old)cleanImpact(prior);item.recoveryItems=[];}
  s.impacts.push(item);
 }
 // Retire the old animation and its decorations together before a new state starts.
 function retireTargetState(s,f){
  const old=[...s.held,...s.impacts].filter(v=>v.f.element===f.element);
  s.held=s.held.filter(v=>!old.includes(v));s.impacts=s.impacts.filter(v=>!old.includes(v));
  for(const item of old)cleanImpact(item);
 }
 // 8-C-6D-1: bounded target-local spatial trajectories; normalized viewport distance.
 // 8-C-6D-7: artistic mobility, not a physical mass simulation. Geometric transforms remain material independent.
 const materialFieldModes=['wind','gravityField','vortex','attract','repel','tornado','turbulence'];
 function fieldMobility(mode,material,policy='auto'){
  if(policy==='keep'&&mode!=='fieldRelease')return 0;
  if(policy==='override'||!materialFieldModes.includes(mode))return 1;
  const air=['wind','vortex','tornado','turbulence'].includes(mode);
  const factors={normal:[1,1],ice:[.65,.8],stone:[.3,.55],metal:[.2,.45],rubber:[.85,.9],glass:[.55,.75],sand:[1.25,1.1],liquid:[1.1,1],smoke:[1.6,1.25]};
  return (factors[material]||factors.normal)[air?0:1];
 }
 function fieldMaterial(s,f){const prior=[...s.held,...s.impacts].reverse().find(v=>v.f.article===f?.article&&['ice','liquid'].includes(v.material));return prior?.material||declaredMaterial(s.p,f);}
 function materialFieldImpact(s,f,i){const k=fieldMobility(i.mode,fieldMaterial(s,f),declaredPolicy(s.p,f));return k===1?i:{...i,moveDistance:i.moveDistance*k,rotation:i.rotation*k};}
 function spatialFrames(i,base,initial=1,vector=null){
  const frames=[],a=i.moveAngle*Math.PI/180,d=base*i.moveDistance/100*i.strength/100*i.amplitude/100;
  for(let j=0;j<=60;j++){
   const t=j/60,back=i.end==='restore'&&t>.8?(1-t)/.2:1,u=Math.min(1,t/(i.end==='restore'?.8:1)),q=u*back;
   const wave=Math.sin(u*2*Math.PI*(i.cycles||2))*Math.sin(Math.PI*u)*back;
   let x=0,y=0,r=0,sx=1,sy=1;
   if(i.mode==='wind'){x=d*(Math.cos(a)*q-Math.sin(a)*wave*.12);y=d*(Math.sin(a)*q+Math.cos(a)*wave*.12);r=i.rotation*q+wave*8*i.strength/100;}
   if(i.mode==='gravityField'){x=Math.cos(a)*d*u*u*back;y=Math.sin(a)*d*u*u*back;sy=Math.max(.2,1-q*.35*i.strength/100);sx=1+q*.12*i.strength/100;}
   if(vector&&['attract','repel'].includes(i.mode)){const len=Math.hypot(vector.x,vector.y),sign=i.mode==='attract'?1:-1,dist=i.mode==='attract'?Math.min(d,len):d;if(len>1e-6){x=sign*vector.x/len*dist*u*u*back;y=sign*vector.y/len*dist*u*u*back;}}
   // Common-centre spiral: rotate each original radial vector, contract toward centre.
   if(i.mode==='tornado'&&vector){const len=Math.hypot(vector.x,vector.y);if(len>1e-6){const theta=2*Math.PI*(i.cycles||2)*u*(i.moveAngle<0?-1:1),c=Math.cos(theta),sn=Math.sin(theta),k=1-Math.min(.9,d/len)*u;const vx=-vector.x,vy=-vector.y;x=(k*(vx*c-vy*sn)-vx)*back;y=(k*(vx*sn+vy*c)-vy)*back;r=i.rotation*q;}}
   if(i.mode==='turbulence'){const phase=(vector?Math.sin(vector.x*.031+vector.y*.047)*Math.PI:0),w=2*Math.PI*(i.cycles||3)*u,env=Math.sin(Math.PI*u)*back;const jx=(Math.sin(w+phase)+.45*Math.sin(w*2.37-phase)) / 1.45,jy=(Math.cos(w*1.31-phase)+.4*Math.sin(w*2.71+phase))/1.4;x=d*(Math.cos(a)*q*.35+jx*env);y=d*(Math.sin(a)*q*.35+jy*env);r=i.rotation*env*jx;}
   // Spatial deformation relative to a shared pivot, in stage CSS pixels.
   if(vector&&i.mode==='warp'){const vx=-vector.x,vy=-vector.y,len=Math.hypot(vx,vy),theta=Math.min(Math.PI,d/Math.max(base*.25,len))*Math.cos(len/Math.max(1,base)*Math.PI)*q*(i.moveAngle<0?-1:1),c=Math.cos(theta),sn=Math.sin(theta);x=vx*c-vy*sn-vx;y=vx*sn+vy*c-vy;r=theta*180/Math.PI;}
   if(vector&&i.mode==='spaceStretch'){const vx=-vector.x,vy=-vector.y,sign=i.moveAngle<0?-1:1,k=Math.min(.9,d/Math.max(1,base))*q*sign;x=vx*k;y=vy*k;sx=sy=1+k;}
   if(vector&&i.mode==='teleport'){const k=t<.4||(i.end==='restore'&&t>=.8)?0:1;x=vector.x*k;y=vector.y*k;}
   if(i.mode==='vortex'){const turn=a+u*2*Math.PI*(i.cycles||1);x=d*Math.cos(turn)*q;y=d*Math.sin(turn)*q;r=i.rotation*q;}
   frames.push({offset:t,...(i.mode==='teleport'?{easing:'steps(1,end)'}:{}),translate:`${x}px ${y}px`,rotate:`${r}deg`,scale:`${sx} ${sy}`,opacity:i.end==='fade'?initial*(1-t):i.end==='hide'&&j===60?0:initial});
  }return frames;
 }
 // 8-C-6D-2: snapshot visible scene targets at activation; move their shared host
 // so ice, text and bubbles travel together. Group fields are temporary overlays.
 // 8-C-6D-6: completed spatial transforms are journaled independently of damage.
 function fieldLedger(p){let l=p._ahFieldLedger;if(!l||l.doc!==p.document)l=p._ahFieldLedger={doc:p.document,index:p.index,events:[]};if(p.index<l.index)l.events=l.events.filter(v=>v.index<p.index);l.index=p.index;return l;}
 function fieldRecords(s){const records=new Map();for(const v of s.ledger.events){if(v.index>s.p.index)continue;if(v.pin)records.set(v.key,v.pin);else records.delete(v.key);}return records;}
 function fieldKey(a){return String(a.dataset.sceneId);}
 function clearFieldPins(s){for(const v of s.fieldPins.values())v.anim.cancel();s.fieldPins.clear();}
 function syncFieldPins(s){const records=fieldRecords(s),stage=s.p.els.stage,r=stage.getBoundingClientRect();if(!r.width||!r.height)return;const sx=stage.clientWidth/r.width,sy=stage.clientHeight/r.height;
  for(const [a,v] of s.fieldPins)if(!a.isConnected||!records.has(fieldKey(a))||records.get(fieldKey(a))!==v.pin||a.classList.contains('is-disappeared')||a.classList.contains('sp-layout-leaving')){v.anim.cancel();s.fieldPins.delete(a);}
  for(const a of s.p.els.scenes.querySelectorAll('.sp-scene[data-scene-id]')){const pin=records.get(fieldKey(a));if(!pin||a.hidden||a.classList.contains('is-disappeared')||a.classList.contains('sp-layout-leaving')||s.fields.some(v=>v.article===a))continue;let v=s.fieldPins.get(a);if(!v){const b=a.getBoundingClientRect();v={pin,x:(r.left+pin.x*r.width-b.left-b.width/2)*sx,y:(r.top+pin.y*r.height-b.top-b.height/2)*sy};const k={translate:`${v.x}px ${v.y}px`,rotate:`${pin.angle}deg`,scale:`${pin.sx} ${pin.sy}`};v.anim=a.animate([k,k],{duration:1,fill:'both',composite:'add'});v.anim.finish();s.fieldPins.set(a,v);}else{const b=a.getBoundingClientRect(),dx=(r.left+pin.x*r.width-b.left-b.width/2)*sx,dy=(r.top+pin.y*r.height-b.top-b.height/2)*sy;if(Math.abs(dx)>.15||Math.abs(dy)>.15){v.x+=dx;v.y+=dy;const k={translate:`${v.x}px ${v.y}px`,rotate:`${pin.angle}deg`,scale:`${pin.sx} ${pin.sy}`};v.anim.effect.setKeyframes([k,k]);}}}
 }
 function finishField(s,v,commit){if(commit&&v.pin){s.ledger.events.push({index:s.p.index,key:fieldKey(v.article),pin:v.pin});const old=s.fieldPins.get(v.article);if(old){old.anim.cancel();s.fieldPins.delete(v.article);}}v.anim.cancel();}
 function beginField(s,e,origin,now,reduced){
  const i=e.i,stage=s.canvas.parentElement,r=stage.getBoundingClientRect();if(!r.width||!r.height||!i.strength||(reduced&&i.fieldEnd!=='stay'&&i.mode!=='fieldRelease'))return;
  const sx=stage.clientWidth/r.width,sy=stage.clientHeight/r.height,base=Math.min(stage.clientWidth,stage.clientHeight);
  const radial=['attract','repel','tornado','turbulence','warp','spaceStretch','teleport','fieldRelease'].includes(i.mode);refreshGeometry(origin);const ox=radial&&i.fieldCenter==='point'?r.left+r.width*i.fieldX/100:origin.bounds.x+origin.bounds.width/2,oy=radial&&i.fieldCenter==='point'?r.top+r.height*i.fieldY/100:origin.bounds.y+origin.bounds.height/2;
  const seen=new Set();for(const a of s.p.els.scenes.querySelectorAll('.sp-scene[data-scene-id]')){
   if(seen.size>=16)break;if(i.fieldScope==='single'&&a!==origin.article)continue;if(a.classList.contains('is-disappeared')||a.classList.contains('sp-layout-leaving')||a.hidden||seen.has(a))continue;
   const prior=[...s.held,...s.impacts].reverse().find(v=>v.f.article===a&&v.f.element?.isConnected);
   const f=g.AhakoTextEffectCore.locate(a,{kind:'bubbleAll'})?.status==='ok'?g.AhakoTextEffectCore.locate(a,{kind:'bubbleAll'}):g.AhakoTextEffectCore.locate(a,{kind:'text'});
   const target=f.status==='ok'?f:prior?.f;if(!target||(i.mode!=='fieldRelease'&&declaredPolicy(s.p,target)==='keep'))continue;
   refreshGeometry(target);const b=target.bounds;if(!b||((i.mode!=='fieldRelease'||i.fieldScope==='radius')&&(b.x+b.width<=r.left||b.x>=r.right||b.y+b.height<=r.top||b.y>=r.bottom)))continue;
   if(i.fieldScope==='radius'&&Math.hypot((b.x+b.width/2-ox)*sx,(b.y+b.height/2-oy)*sy)>base*i.fieldRadius/100)continue;
   seen.add(a);if(i.mode==='fieldRelease'){s.ledger.events.push({index:s.p.index,key:fieldKey(a),pin:null});const old=s.fieldPins.get(a);if(old){old.anim.cancel();s.fieldPins.delete(a);}for(const v of s.fields.filter(v=>v.article===a))v.anim.cancel();s.fields=s.fields.filter(v=>v.article!==a);continue;}const vector=i.mode==='teleport'?{x:(ox-origin.bounds.x-origin.bounds.width/2)*sx,y:(oy-origin.bounds.y-origin.bounds.height/2)*sy}:{x:(ox-b.x-b.width/2)*sx,y:(oy-b.y-b.height/2)*sy};const frames=spatialFrames({...materialFieldImpact(s,target,i),end:i.fieldEnd==='stay'?'stay':'restore'},base,1,vector).map(({opacity,...k})=>k);
   try{const last=frames[frames.length-1],b0=a.getBoundingClientRect(),old=fieldRecords(s).get(fieldKey(a)),[dx,dy]=last.translate.split(' ').map(parseFloat),[kx,ky]=last.scale.split(' ').map(Number);const pin=i.fieldEnd==='stay'?{x:(b0.left+b0.width/2-r.left+dx/sx)/r.width,y:(b0.top+b0.height/2-r.top+dy/sy)/r.height,angle:(old?.angle||0)+parseFloat(last.rotate),sx:(old?.sx||1)*kx,sy:(old?.sy||1)*ky}:null;const duration=reduced?1:i.duration*1000;const anim=a.animate(reduced?[last,last]:frames,{duration,fill:'none',composite:'add'});s.fields.push({article:a,anim,pin,until:now+duration});}catch(_){}
  }
 }
 function dispatchImpact(s,e,f,now,reduced){const i=e.i;if(i&&f?.status==='ok'&&materialFieldModes.includes(i.mode)&&i.fieldScope==='single'&&i.end==='restore'&&i.motion==='none'&&!['word','character'].includes(f.spec?.kind)&&(declaredPolicy(s.p,f)==='keep'||fieldMaterial(s,f)!=='normal'||[...s.held,...s.impacts].some(v=>v.f.article===f.article))){beginField(s,e,f,now,reduced);return;}if(e.i&&(e.i.fieldScope!=='single'||e.i.fieldEnd==='stay'||['attract','repel','tornado','turbulence','warp','spaceStretch','teleport','fieldRelease'].includes(e.i.mode))&&['wind','gravityField','vortex','attract','repel','tornado','turbulence','warp','spaceStretch','teleport','fieldRelease'].includes(e.i.mode))beginField(s,e,f,now,reduced);else beginImpact(s,e,f,now,reduced);}
 function beginImpact(s,e,f,now,reduced){const prior=[...s.held,...s.impacts].reverse().find(v=>v.f.element===f?.element&&['ice','liquid'].includes(v.material));const base=declaredMaterial(s.p,f);const oldIce=e.iceColor||(prior?.material==='ice'?prior.i.color:null)||(base==='ice'?'#88bfd8':null);const i=e.i?(e.materialResolved?e.i:materialReaction(e.i,prior?.i,e.c,base,declaredPolicy(s.p,f))):null;const thaw=declaredPolicy(s.p,f)!=='override'&&!!oldIce&&['burn','melt','evaporate','liquefy'].includes(i?.mode);if(!i||!i.strength||f?.status!=='ok')return;if(i.mode==='recover'){beginRecovery(s,i,f,now,reduced);return;}if(replacesState(i,f.spec)){retireTargetState(s,f);setSpace(s,f,i,e.sc?s.p.document.scenes.indexOf(e.sc):s.p.index);}syncSpace(s);refreshGeometry(f);const extended=!reduced&&(i.motion!=='none'||i.end!=='restore');const item={f,i,start:now,duration:reduced?Math.min(.35,i.duration):i.duration+(extended?i.moveHold+(i.motion==='none'?0:i.moveDuration):0),extended,anim:null,material:materialState(i),iceColor:oldIce,thaw};s.impacts.push(item);
 const partial=['word','character'].includes(f.spec?.kind);const el=f.spec?.kind==='bubbleFrame'?(f.element.querySelector(':scope > .sp-handdrawn-frame-svg')||null):f.element;
 if(partial||!el?.animate||(i.mode==='flash'&&!item.extended))return;if(i.mode==='shatter'){if(reduced){item.extended=i.end!=='restore';if(item.extended)item.splitAnims=[el.animate([{opacity:0},{opacity:0}],{duration:item.duration*1000,fill:'both'})];}else makeShatter(s,item,el);return;}if(reduced){if(['melt','liquefy','evaporate','wind','gravityField','vortex','attract','repel','tornado','turbulence','warp','spaceStretch','teleport','fieldRelease'].includes(i.mode)&&i.end!=='restore'){item.extended=true;item.splitAnims=[el.animate([{opacity:1},{opacity:i.end==='stay'?1:0}],{duration:item.duration*1000,fill:'both'})];}return;}
 // 8-C-6B-4: burn the visible target, not the background; original DOM is retained.
 // 8-C-6B-5: target-relative water reactions; no background water layer.
 // 8-C-6C-3: target-local phase changes. No source text is mutated.
 if(['melt','liquefy','evaporate'].includes(i.mode)){
  const b=el.getBoundingClientRect(),box=f.bounds;if(!b.width||!b.height)return;
  const stage=s.canvas.parentElement,sr=stage.getBoundingClientRect(),sx=stage.clientWidth/sr.width||1,sy=stage.clientHeight/sr.height||1;
  const power=i.strength/100,initial=Number(getComputedStyle(el).opacity),frames=[],cx=(box.x+box.width/2-b.left)*sx,cy=(box.y+box.height-b.top)*sy;
  const dist=Math.min(stage.clientWidth,stage.clientHeight)*i.moveDistance/100*power;
  for(let j=0;j<=48;j++){const t=j/48,back=i.end==='restore'&&i.mode!=='melt'&&t>.8?(1-t)/.2:1,u=Math.min(1,t/(i.end==='restore'&&i.mode!=='melt'?.8:1)),q=u*back*power;
   let opacity=i.end==='fade'?initial*(1-t):i.end==='hide'&&j===48?0:initial;
   if(i.mode==='melt')frames.push({offset:t,filter:`saturate(${1-q*.15})`,opacity});
   else if(i.mode==='liquefy')frames.push({offset:t,transformOrigin:`${cx}px ${cy}px`,scale:`${1+q*.65} ${Math.max(.08,1-q*.92)}`,translate:`0px ${dist*q*q}px`,filter:`blur(${q*.8}px)`,opacity});
   else frames.push({offset:t,transformOrigin:`${cx}px ${cy}px`,scale:`${1+q*.22} ${1+q*.18}`,translate:`0px ${-dist*q}px`,filter:`blur(${q*4}px)`,opacity:opacity*(1-q)});
  }
  try{item.splitAnims=[el.animate(frames,{duration:item.duration*1000,fill:i.end==='restore'?'none':'both'})];}catch(_){}return;
 }
 if(['wind','gravityField','vortex','attract','repel','tornado','turbulence','warp','spaceStretch','teleport','fieldRelease'].includes(i.mode)){
  const stage=s.canvas.parentElement,base=Math.min(stage.clientWidth,stage.clientHeight);
  try{item.splitAnims=[el.animate(spatialFrames({...i,moveDistance:i.moveDistance*fieldMobility(i.mode,prior?.material||declaredMaterial(s.p,f),declaredPolicy(s.p,f)),rotation:i.rotation*fieldMobility(i.mode,prior?.material||declaredMaterial(s.p,f),declaredPolicy(s.p,f))},base,Number(getComputedStyle(el).opacity)),{duration:item.duration*1000,fill:i.end==='restore'?'none':'both'})];}catch(_){}return;
 }
 if(['float','flow','sink'].includes(i.mode)){
  const b=el.getBoundingClientRect(),fbox=f.bounds;if(!b.height||!b.width)return;
  const stage=s.canvas.parentElement,scaleY=stage.clientHeight/stage.getBoundingClientRect().height||1;
  const power=i.strength/100,initial=Number(getComputedStyle(el).opacity),frames=[];
  const dist=Math.min(stage.clientWidth,stage.clientHeight)*i.moveDistance/100*power;
  const bottom=Math.max(0,Math.min(100,100*(b.bottom-fbox.y-fbox.height)/b.height));
  const top=Math.max(bottom,Math.min(100,100*(b.bottom-fbox.y)/b.height));
  const a=i.moveAngle*Math.PI/180;
  for(let j=0;j<=60;j++){
   const t=j/60,restore=i.end==='restore'&&t>.8?(1-t)/.2:1,u=Math.min(1,t/(i.end==='restore'?.8:1)),q=u*restore;
   const wave=Math.sin(u*Math.PI*2*(i.cycles||2))*Math.sin(Math.PI*u)*power*restore;
   let x=0,y=0,rot=0,cut=0;
   if(i.mode==='float'){x=wave*dist*.12;y=-Math.sin(Math.PI*u)*dist*.25*restore;rot=wave*8;}
   if(i.mode==='flow'){x=Math.cos(a)*dist*q;y=Math.sin(a)*dist*q+wave*8;rot=(i.rotation||12)*q+wave*5;}
   if(i.mode==='sink'){y=dist*q;rot=i.rotation*q+wave*4;cut=q>0?bottom+(top-bottom)*q*power:0;}
   const opacity=i.end==='fade'?initial*(1-t):i.end==='hide'&&j===60?0:initial;
   frames.push({offset:t,...(i.mode==='teleport'?{easing:'steps(1,end)'}:{}),translate:`${x}px ${y}px`,rotate:`${rot}deg`,filter:`saturate(${1+q*.35})`,clipPath:`inset(0 0 ${cut}% 0)`,opacity});
  }
  try{item.splitAnims=[el.animate(frames,{duration:item.duration*1000,fill:i.end==='restore'?'none':'both',composite:'replace'})];}catch(_){}return;
 }
 // 8-C-6B-6: frost treatment on the existing target, retaining original layout.
 // 8-C-6B-7: erosion and absorption, target-relative and non-destructive.
 if(['erode','absorb'].includes(i.mode)){
  const b=el.getBoundingClientRect(),box=f.bounds;if(!b.width||!b.height)return;
  const stage=s.canvas.parentElement,sr=stage.getBoundingClientRect(),sx=stage.clientWidth/sr.width||1,sy=stage.clientHeight/sr.height||1;
  const power=i.strength/100,initial=Number(getComputedStyle(el).opacity),frames=[];
  const cx=(box.x+box.width/2-b.left)*sx,cy=(box.y+box.height/2-b.top)*sy;
  const left=Math.max(0,Math.min(100,(box.x-b.left)/b.width*100)),right=Math.max(left,Math.min(100,(box.x+box.width-b.left)/b.width*100));
  for(let j=0;j<=48;j++){
   const t=j/48,back=i.end==='restore'&&t>.8?(1-t)/.2:1,q=Math.min(1,t/(i.end==='restore'?.8:1))*back*power;
   const opacity=i.end==='fade'?initial*(1-t):i.end==='hide'&&j===48?0:initial;
   if(i.mode==='erode'){
    const cut=q>0?left+(right-left)*q:0;
    frames.push({offset:t,clipPath:`inset(0 0 0 ${cut}%)`,filter:`grayscale(${q*.8}) brightness(${1-q*.65})`,opacity});
   }else{
    const scale=Math.max(.02,1-q*.98);
    frames.push({offset:t,transformOrigin:`${cx}px ${cy}px`,scale:`${scale}`,rotate:`${i.rotation*q}deg`,opacity:opacity*(1-q*.8)});
   }
  }
  try{item.splitAnims=[el.animate(frames,{duration:item.duration*1000,fill:i.end==='restore'?'none':'both'})];}catch(_){}return;
 }
 if(['freeze','crack'].includes(i.mode)){
  const power=i.strength/100,initial=Number(getComputedStyle(el).opacity),frames=[];
  for(let j=0;j<=40;j++){const t=j/40,back=i.end==='restore'&&t>.8?(1-t)/.2:1,q=Math.min(1,t/(i.end==='restore'?.8:1))*back*power;
   const opacity=i.end==='fade'?initial*(1-t):i.end==='hide'&&j===40?0:initial;
   frames.push({offset:t,filter:`grayscale(${q*.7}) brightness(${1+q*.16}) drop-shadow(0 0 ${q*3}px ${i.color})`,opacity});}
  try{item.splitAnims=[el.animate(frames,{duration:item.duration*1000,fill:i.end==='restore'?'none':'both'})];}catch(_){}return;
 }
 if(i.mode==='burn'){
  const b=el.getBoundingClientRect(),fbox=f.bounds;if(!b.height||!b.width)return;
  const bottom=Math.max(0,Math.min(100,100*(b.bottom-fbox.y-fbox.height)/b.height));
  const top=Math.max(bottom,Math.min(100,100*(b.bottom-fbox.y)/b.height));
  const power=i.strength/100, initial=Number(getComputedStyle(el).opacity), frames=[];
  for(let j=0;j<=32;j++){const t=j/32,restore=i.end==='restore'&&t>.8?(1-t)/.2:1,q=Math.max(0,Math.min(1,((t-(thaw?.3:0))/(thaw?.7:1))/(i.end==='restore'?.8:1)))*restore*power;
   const cut=q>0?bottom+(top-bottom)*q:0;
   frames.push({offset:t,filter:`sepia(${Math.min(1,q*2)}) saturate(${1+q*1.8}) brightness(${1-q*.72})`,clipPath:`inset(0 0 ${cut}% 0)`,opacity:i.end==='fade'?initial*(1-t):i.end==='hide'&&j===32?0:initial});}
  try{item.splitAnims=[el.animate(frames,{duration:item.duration*1000,fill:i.end==='restore'?'none':'both'})];}catch(_){}return;
 }
 if(i.mode==='split'){makeSplit(s,item,el);return;}
 const frames=i.mode==='flash'?[{transform:'none'},{transform:'none'}]:impactFrames(i,f.bounds);
 try{item.anim=el.animate(frames,{duration:(item.extended?i.duration:item.duration)*1000,easing:'linear',fill:'none',composite:'add'});if(item.extended){item.splitAnims=[el.animate(motionFrames(i,Math.min(s.canvas.parentElement.clientWidth,s.canvas.parentElement.clientHeight)).map(({opacity,...f})=>f),{duration:item.duration*1000,fill:i.end==='restore'?'none':'forwards',composite:'add'}),...(['fade','hide'].includes(i.end)?[el.animate([{opacity:Number(getComputedStyle(el).opacity)},{opacity:Number(getComputedStyle(el).opacity),offset:i.end==='hide'?.999:Math.min(.999,(i.duration+i.moveHold)/item.duration)},{opacity:0,offset:1}],{duration:item.duration*1000,fill:'forwards'})]:[])];}}catch(_){} }
 
 function stop(p){const s=p._ahTextCast;if(!s)return;cancelAnimationFrame(s.raf);for(const v of s.fields||[])v.anim.cancel();clearFieldPins(s);for(const i of [...(s.impacts||[]),...(s.held||[])])cleanImpact(i);s.canvas.remove();p._ahTextCast=null;}
 function start(p,preview=false,historyOnly=false){stop(p);const stage=p.els?.stage,scene=p.document?.scenes?.[p.index];if(!stage||!scene||p._audioRenderMode==='cover')return;
 const space=resetSpace(p),ledger0=fieldLedger(p),ledger=preview?{...ledger0,events:[...ledger0.events]}:ledger0;const entries=(historyOnly?[]:scene.presentation?.textEffectTargets||[]).slice(0,8).map(target=>({target,c:normalize(target.cast),i:normalizeImpact(target.impact),born:null,castDone:false,selfDone:false})).filter(e=>(e.c&&e.c.strength>0)||(e.i&&e.i.strength>0&&e.i.trigger==='self'));const history=(p.document.scenes||[]).slice(0,p.index).flatMap(sc=>(sc.presentation?.textEffectTargets||[]).map(target=>({sc,target,i:normalizeImpact(target.impact),c:normalize(target.cast)}))).filter(e=>e.i&&e.i.strength>0&&e.i.fieldScope==='single'&&replacesState(e.i,e.i.trigger==='arrival'?e.c?.destination:e.target));if(!entries.length&&!history.length&&!ledger.events.length&&!Array.from(space.records.values()).some(v=>v.active))return;
 const canvas=document.createElement('canvas');canvas.className='sp-text-cast-layer';canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5';stage.append(canvas);const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return;}const s={canvas,p,space,raf:0,start:performance.now(),last:-Infinity,impacts:[],held:[],fields:[],ledger,fieldPins:new Map(),preview};p._ahTextCast=s;
 const reduced=g.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;let historyApplied=false;
 function tick(now){if(p._ahTextCast!==s)return;if(p.destroyed||p.document?.scenes?.[p.index]!==scene||!stage.isConnected||!canvas.isConnected||p.ended){stop(p);return;}s.fields=s.fields.filter(v=>{if(now<v.until&&v.article.isConnected)return true;finishField(s,v,v.article.isConnected&&now>=v.until);return false;});syncSpace(s);syncFieldPins(s);if(now-s.last<1000/30){s.raf=requestAnimationFrame(tick);return;}s.last=now;s.held=s.held.filter(item=>{if(item.f.element?.isConnected&&!item.f.article?.classList.contains('is-disappeared')&&!item.f.article?.classList.contains('sp-layout-leaving'))return true;cleanImpact(item);return false;});for(const item of [...s.held,...s.impacts])syncItem(s,item);
 const w=stage.clientWidth,h=stage.clientHeight,r=stage.getBoundingClientRect();if(!w||!h||!r.width||!r.height||document.hidden||p.els.cover?.hidden===false||p.els.ending?.hidden===false){ctx.clearRect(0,0,canvas.width,canvas.height);s.raf=requestAnimationFrame(tick);return;}
 const scale=Math.min(1,800/Math.max(w,h)),cw=Math.max(1,Math.round(w*scale)),ch=Math.max(1,Math.round(h*scale));if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}ctx.setTransform(cw/w,0,0,ch/h,0,0);ctx.clearRect(0,0,w,h);const sx=w/r.width,sy=h/r.height,base=Math.min(w,h);let pending=false;
 const center=f=>[(f.bounds.x+f.bounds.width/2-r.left)*sx,(f.bounds.y+f.bounds.height/2-r.top)*sy];
 let castStyle='classic';
 function impactParticle(x,y,w,h,col,style,ellipse=false){ctx.save();ctx.fillStyle=col;if(style==='ink'){ctx.fillRect(x-w*.45,y-h*.45,Math.max(.8,w*.9),Math.max(.8,h*.9));}else if(style==='neon'){ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=5;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(x,y,Math.max(.7,w),Math.max(.7,h),0,0,Math.PI*2);ctx.stroke();}else if(style==='soft'){const rad=Math.max(2,w,h)*2.2;const gr=ctx.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,col);gr.addColorStop(1,'transparent');ctx.fillStyle=gr;ctx.globalAlpha*=.65;ctx.fillRect(x-rad,y-rad,2*rad,2*rad);}else if(ellipse){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill();}else ctx.fillRect(x,y,w,h);ctx.restore();}
 function dot(x,y,rad,col,alpha){if(rad<=0||alpha<=0)return;if(castStyle==='ink'){ctx.save();ctx.globalAlpha=Math.min(1,alpha);ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,rad*.63,0,Math.PI*2);ctx.fill();ctx.restore();return;}if(castStyle==='neon'){ctx.save();ctx.globalAlpha=Math.min(1,alpha);ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=Math.min(16,rad);ctx.lineWidth=Math.max(1,rad*.16);ctx.beginPath();ctx.arc(x,y,rad*.55,0,Math.PI*2);ctx.stroke();ctx.restore();return;}if(castStyle==='soft'){rad*=1.45;alpha*=.55;}const gr=ctx.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,col);gr.addColorStop(.35,col);gr.addColorStop(1,col+'00');ctx.globalAlpha=Math.min(1,alpha);ctx.fillStyle=gr;ctx.fillRect(x-rad,y-rad,rad*2,rad*2);}
 // 8-C-6A-3C: visual form is independent of travel and arrival timing.
 function drawCastForm(c,x,y,ex,ey,q,power,radius,label){
 const dx=ex-x,dy=ey-y,len=Math.hypot(dx,dy),a=len>.01?Math.atan2(dy,dx):c.angle*Math.PI/180,px=x+dx*q,py=y+dy*q,fade=Math.sin(Math.PI*q)*power;
 ctx.save();ctx.strokeStyle=ctx.fillStyle=c.color;ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=Math.min(1,fade);ctx.lineWidth=Math.max(1,radius*.18);if(c.style==='neon'){ctx.shadowColor=c.color;ctx.shadowBlur=Math.min(20,radius*1.2);}else if(c.style==='soft'){ctx.globalAlpha*=.55;ctx.lineWidth*=1.6;ctx.shadowColor=c.color;ctx.shadowBlur=Math.min(12,radius*.8);}else if(c.style==='ink'){ctx.lineCap='butt';ctx.lineJoin='miter';}
 if(c.form==='slash'){ctx.translate(px,py);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-radius*.7,-radius*2.4);ctx.quadraticCurveTo(radius*1.9,0,-radius*.7,radius*2.4);ctx.quadraticCurveTo(radius*.5,0,-radius*.7,-radius*2.4);ctx.fill();ctx.globalAlpha=fade*.7;ctx.strokeStyle='#ffffff';ctx.lineWidth=Math.max(1,radius*.07);ctx.beginPath();ctx.moveTo(-radius*.7,-radius*2.4);ctx.quadraticCurveTo(radius*1.9,0,-radius*.7,radius*2.4);ctx.stroke();}
 else if(c.form==='strike'){ctx.translate(px,py);ctx.rotate(a);for(let j=0;j<5;j++){const yy=(j-2)*radius*.55;ctx.beginPath();ctx.moveTo(-radius*(2.5-Math.abs(j-2)*.3),yy);ctx.lineTo(radius*.7,yy*.35);ctx.stroke();}ctx.globalAlpha=fade*.9;ctx.beginPath();ctx.ellipse(radius*.5,0,radius*.7,radius*.85,0,0,Math.PI*2);ctx.stroke();}
 else if(c.form==='beam'){ctx.lineWidth=radius*.7;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(px,py);ctx.stroke();ctx.globalAlpha=fade*.85;ctx.strokeStyle='#ffffff';ctx.lineWidth=Math.max(1,radius*.18);ctx.stroke();}
 else if(c.form==='lightning'){const count=Math.max(3,Math.min(20,Math.ceil(len*q/14)));ctx.beginPath();ctx.moveTo(x,y);for(let j=1;j<=count;j++){const k=q*j/count,off=j===count?0:Math.sin(j*12.989+Math.floor(q*24)*3.1)*radius;ctx.lineTo(x+dx*k-Math.sin(a)*off,y+dy*k+Math.cos(a)*off);}ctx.stroke();ctx.globalAlpha=fade*.75;ctx.strokeStyle='#ffffff';ctx.lineWidth=Math.max(1,radius*.07);ctx.stroke();}
 else if(c.form==='stream'){for(let j=0;j<24;j++){const k=Math.max(0,q-j*.025),off=Math.sin(j*2.4+q*12)*radius*.7;dot(x+dx*k-Math.sin(a)*off,y+dy*k+Math.cos(a)*off,Math.max(1,radius*(.12+j%3*.09)),c.color,fade*(1-j/24));}}
 else if(c.form==='ring'){ctx.beginPath();ctx.ellipse(px,py,Math.max(1,radius*(.5+q*2)),Math.max(1,radius*(.25+q)),a,0,Math.PI*2);ctx.stroke();}
 else if(c.form==='instant'){const k=q<.5?0:1;dot(x+dx*k,y+dy*k,radius*(.5+Math.sin(Math.PI*(q*2%1))),c.color,power*.8);}
 else if(c.form==='text'){ctx.font=`${Math.max(10,radius*1.6)}px sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,px,py);}
 ctx.restore();}
 if(!historyApplied){historyApplied=true;const materials=new Map();for(const e of history){const dest=e.i.trigger==='arrival'?e.c?.mode==='transfer'&&e.c.strength>0?e.c.destination:null:e.target;if(!dest)continue;const f=e.i.mode==='recover'?recoveryTarget(p,s,dest,e.sc.id,p.document.scenes.indexOf(e.sc)):p.resolveTextEffectTarget(dest,dest.sceneId??e.sc.id);if(f.status!=='ok')continue;const prior=materials.get(f.element);if(prior&&['freeze','crack'].includes(prior.mode))e.iceColor=prior.color;e.i=materialReaction(e.i,prior,e.c,declaredMaterial(p,f),declaredPolicy(p,f));e.materialResolved=true;if(!replacesState(e.i,f.spec))continue;if(materialState(e.i)!=='normal'&&e.i.end==='stay')materials.set(f.element,e.i);else materials.delete(f.element);}const seen=new Set();for(const e of history.slice().reverse()){const dest=e.i.trigger==='arrival'?e.c?.mode==='transfer'&&e.c.strength>0?e.c.destination:null:e.target;if(!dest)continue;const f=e.i.mode==='recover'?recoveryTarget(p,s,dest,e.sc.id,p.document.scenes.indexOf(e.sc)):p.resolveTextEffectTarget(dest,dest.sceneId??e.sc.id);if(f.status!=='ok'||seen.has(f.element)||!replacesState(e.i,f.spec))continue;seen.add(f.element);if(e.i.mode==='recover')continue;if(e.i.end==='restore'){setSpace(s,f,e.i,p.document.scenes.indexOf(e.sc));syncSpace(s);continue;}const count=s.impacts.length;beginImpact(s,e,f,now,reduced);if(s.impacts.length>count){const item=s.impacts.pop();if(item.extended&&(item.splitNodes?.length||item.splitAnims?.length)){for(const a of [item.anim,...(item.splitAnims||[])])if(a)try{a.finish();}catch(_){}s.held.push(item);}else cleanImpact(item);}}}
 for(const e of entries){const c=e.c;castStyle=c?.style||'classic';
 if(e.i?.trigger==='self'&&!e.selfDone){pending=true;if((now-s.start)/1000>=(preview?0:e.i.delay)){const f=e.i.mode==='recover'?recoveryTarget(p,s,e.target,scene.id):p.resolveTextEffectTarget(e.target,scene.id);if(f.status==='ok'){dispatchImpact(s,e,f,now,reduced);e.selfDone=true;}else if((now-s.start)/1000>60+e.i.delay)e.selfDone=true;}}
 if(!c||!c.strength||e.done)continue;pending=true;if((now-s.start)/1000<(preview?0:c.delay))continue;const f=p.resolveTextEffectTarget(e.target,scene.id);if(f.status!=='ok'){if((now-s.start)/1000>60+c.delay)e.done=true;continue;}let dest=null;if(c.mode==='transfer'){dest=c.destination&&(e.i?.mode==='recover'?recoveryTarget(p,s,c.destination,c.destination.sceneId??scene.id):(retainedTarget(s,c.destination,c.destination.sceneId??scene.id)||p.resolveTextEffectTarget(c.destination,c.destination.sceneId??scene.id)));if(dest?.status!=='ok'){if((now-s.start)/1000>60+c.delay)e.done=true;continue;}}if(e.born===null)e.born=now;const t=(now-e.born)/1000,charge=reduced?0:c.charge,duration=reduced?Math.min(.35,c.duration):c.duration;if(t>=charge+duration){e.done=true;if(c.mode==='transfer'&&e.i?.trigger==='arrival')dispatchImpact(s,e,dest,now,reduced);continue;}
 const [x,y]=center(f),radius=Math.max(2,c.size),power=c.strength/100;const a=c.angle*Math.PI/180;const [ex,ey]=dest?center(dest):[x+Math.cos(a)*base*c.distance/100,y+Math.sin(a)*base*c.distance/100];
 if(t<charge){const q=t/Math.max(.001,charge);for(let i=0;i<12;i++){const ang=i*2.399+t*2;const d=(1-q)*radius*3+radius*.25;dot(x+Math.cos(ang)*d,y+Math.sin(ang)*d,radius*.35,c.color,power*(.25+q*.5));}dot(x,y,radius*(.4+q),c.color,power*q*.5);continue;}
 const q=Math.max(0,Math.min(1,(t-charge)/duration)),fade=Math.sin(Math.PI*q)*power;
 if(reduced||c.mode==='fizzle'){dot(x,y,radius*(1-q*.75),c.color,power*(1-q)*.8);continue;}
 if(c.form!=='orb'){const label=c.label||String(f.element?.textContent||'').trim().slice(0,24)||'！';if(c.mode==='release'){if(c.form==='ring'){drawCastForm(c,x,y,x,y,q,power,Math.max(radius,base*c.distance/300),label);}else if(c.form==='instant'){drawCastForm(c,x,y,x,y,q,power,radius,label);}else for(let j=0;j<6;j++){const a=j*Math.PI/3+c.angle*Math.PI/180;drawCastForm(c,x,y,x+Math.cos(a)*base*c.distance/100,y+Math.sin(a)*base*c.distance/100,q,power,radius,label);}}else drawCastForm(c,x,y,ex,ey,q,power,radius,label);continue;}
 if(c.mode==='release'){for(let i=0;i<24;i++){const ang=i*2.399,d=q*base*c.distance/100*(.4+(i%5)*.15);dot(x+Math.cos(ang)*d,y+Math.sin(ang)*d,radius*(.35+(i%3)*.17),c.color,fade*.75);}continue;}
 for(let i=0;i<15;i++){const k=Math.max(0,q-i*.018);dot(x+(ex-x)*k,y+(ey-y)*k,radius*(1-i/20),c.color,fade*(1-i/15)*.65);}dot(x+(ex-x)*q,y+(ey-y)*q,radius,c.color,power*Math.min(1,(1-q)*8,q*8));
 }
 castStyle='classic';
 // Frost and branching cracks are drawn relative to the actual text rectangles.
 function drawIce(item,t,held=false){const i=item.i,f=item.f,host=f.article;if(!host?.isConnected||host.classList.contains('is-disappeared')||host.classList.contains('sp-layout-leaving')){item.iceNode?.remove();item.iceNode=null;item.iceKey=null;return;}refreshGeometry(f);const power=i.strength/100,back=i.end==='restore'&&t>.8?(1-t)/.2:1,q=Math.max(0,Math.min(1,t/(i.end==='restore'?.8:1)))*back*power;
 const b=host.getBoundingClientRect(),w=host.clientWidth,h=host.clientHeight;if(!b.width||!b.height||!w||!h)return;
 const ns='http://www.w3.org/2000/svg';let svg=item.iceNode;if(!svg){svg=document.createElementNS(ns,'svg');svg.setAttribute('aria-hidden','true');svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:5;';host.append(svg);item.iceNode=svg;}
 svg.style.opacity=String(Math.max(0,q));svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.setAttribute('preserveAspectRatio','none');const sx=w/b.width,sy=h/b.height;
 const rects=f.rects.slice(0,24).map(rr=>[(rr.x-b.left)*sx,(rr.y-b.top)*sy,rr.width*sx,rr.height*sy]);const crack=i.mode==='crack'?Math.max(0,Math.min(1,(t-.25)/.45)):0;const key=JSON.stringify([rects.map(rr=>rr.map(v=>Math.round(v*10)/10)),Math.round(crack*20),i.color,i.style]);if(item.iceKey===key)return;item.iceKey=key;svg.replaceChildren();
 const add=(tag,attrs)=>{const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));svg.append(el);};
 for(const [x,y,bw,bh] of rects){if(bw<=0||bh<=0)continue;const pad=Math.min(5,bh*.12),xx=x-pad,yy=y-pad,ww=bw+2*pad,hh=bh+2*pad;const ink=i.style==='ink',neon=i.style==='neon',soft=i.style==='soft';if(neon||soft)add('rect',{x:xx-2,y:yy-2,width:ww+4,height:hh+4,rx:soft?5:2,fill:i.color,'fill-opacity':soft?.07:.04,stroke:i.color,'stroke-opacity':soft?.12:.22,'stroke-width':soft?5:4});add('rect',{x:xx,y:yy,width:ww,height:hh,rx:soft?4:0,fill:i.color,'fill-opacity':ink?.035:soft?.19:.12,stroke:i.color,'stroke-opacity':ink?.95:neon?.95:soft?.25:.65,'stroke-width':ink?1.6:neon?1.8:1});let d='';for(let j=0;j<8;j++){const px=xx+ww*((j*.618)%1),py=yy+hh*((j*.381+.13)%1),sz=Math.min(5,Math.max(1.5,bh*.09));d+=`M${px-sz} ${py}h${sz*2}M${px} ${py-sz}v${sz*2}`;}add('path',{d,fill:'none',stroke:i.color,'stroke-opacity':ink?.95:soft?.25:.7,'stroke-width':ink?1.4:neon?1.5:1});if(crack>0)add('path',{d:`M${x+bw*.46} ${yy} L${x+bw*.54} ${y+bh*.25} L${x+bw*.37} ${y+bh*.5} L${x+bw*.57} ${y+bh*.72} L${x+bw*.49} ${yy+hh} M${x+bw*.37} ${y+bh*.5} L${x+bw*.17} ${y+bh*.58} L${xx} ${y+bh*.43} M${x+bw*.54} ${y+bh*.25} L${x+bw*.78} ${y+bh*.35} L${xx+ww} ${y+bh*.19}`,fill:'none',stroke:i.color,'stroke-opacity':crack*(soft?.45:.9),'stroke-width':ink?1.8:neon?2:1.3});}
 }
 // Keep the arrival reaction alive after the projectile itself ends.
 s.impacts=s.impacts.filter(item=>{const q=(now-item.start)/1000/item.duration;if(!item.f.element?.isConnected){cleanImpact(item);return false;}if(q>=1){if(item.thaw){item.iceNode?.remove();item.iceNode=null;}if(item.i.mode==='recover'||item.i.end==='restore')releaseSpace(s,item.f);if(item.extended&&item.i.end!=='restore'&&(item.splitNodes?.length||item.splitAnims?.length)){s.held.push(item);return false;}cleanImpact(item);return false;}const i=item.i;castStyle=i.style||'classic';const power=i.strength/100;const alpha=Math.sin(Math.PI*Math.min(1,q+.12))*power;const f=item.f;if(item.thaw&&!reduced){const phase=i.mode==='burn'?.3:1;if(q<phase){const saved=item.i;item.i={...i,mode:'freeze',end:'stay',color:item.iceColor,strength:100};drawIce(item,1);item.i=saved;if(item.iceNode)item.iceNode.style.opacity=String(1-q/phase);}else{item.iceNode?.remove();item.iceNode=null;item.iceKey=null;}}
 if(['melt','liquefy','evaporate'].includes(i.mode)&&!reduced){const t=Math.max(0,Math.min(1,q));ctx.save();for(const rr of f.rects.slice(0,12)){const x=(rr.x-r.left)*sx,y=(rr.y-r.top)*sy,bw=rr.width*sx,bh=rr.height*sy;for(let j=0;j<12;j++){const age=(t*2+j*.137)%1,px=x+bw*((j*.618)%1)+Math.sin(j*8+t*5)*age*8,py=i.mode==='evaporate'?y-age*(bh+25):y+bh+age*age*(bh+18);ctx.globalAlpha=Math.sin(Math.PI*t)*power*(1-age)*.65;ctx.fillStyle=i.color;impactParticle(px,py,1+j%3*.7,i.mode==='evaporate'?2+j%3:2+j%3*1.2,i.color,i.style,true);}}ctx.restore();return true;}
 if(i.mode==='recover'){const t=Math.max(0,Math.min(1,q));for(const track of item.reverseTracks||[])try{track.a.currentTime=track.current*(1-t);}catch(_){}for(const prior of item.recoveryItems||[])if(['freeze','crack'].includes(prior.i.mode)&&!reduced)drawIce(prior,1-t);const fade=Math.sin(Math.PI*t)*power;for(const rr of f.rects.slice(0,24)){const x=(rr.x+rr.width/2-r.left)*sx,y=(rr.y+rr.height/2-r.top)*sy,rad=Math.max(6,Math.min(80,Math.max(rr.width*sx,rr.height*sy)*.6));if(i.glow>0){dot(x,y,rad,i.color,fade*i.glow/100*.5);if(!reduced)for(let j=0;j<12;j++){const a=j*2.399+t*2,d=rad*(1-t)*(.7+j%3*.25);dot(x+Math.cos(a)*d,y+Math.sin(a)*d,2+j%3,i.color,fade*i.glow/100*.7);}}}return true;}if(['erode','absorb'].includes(i.mode)&&!reduced){const t=Math.max(0,Math.min(1,q)),back=i.end==='restore'&&t>.8?(1-t)/.2:1,u=Math.min(1,t/(i.end==='restore'?.8:1))*back,power=i.strength/100;ctx.save();for(const rr of f.rects.slice(0,12)){const x=(rr.x-r.left)*sx,y=(rr.y-r.top)*sy,bw=rr.width*sx,bh=rr.height*sy;if(bw<=0||bh<=0)continue;const cx=x+bw/2,cy=y+bh/2,edge=x+bw*u*power;for(let j=0;j<16;j++){const age=(t*2+j*.137)%1,a=j*2.399+t*5;let px,py;if(i.mode==='erode'){px=edge-Math.sin(age*Math.PI)*Math.min(22,bw*.4);py=y+bh*((j*.618)%1)+Math.sin(a)*age*8;}else{const rad=(1-age)*(Math.max(bw,bh)*.7+8)*(1-u*.75);px=cx+Math.cos(a)*rad;py=cy+Math.sin(a)*rad*.65;}ctx.globalAlpha=power*Math.sin(Math.PI*t)*(.3+.6*(1-age));ctx.fillStyle=i.color;const size=1+j%3;impactParticle(px,py,size,size,i.color,i.style);}if(i.glow>0)dot(i.mode==='erode'?edge:cx,cy,Math.max(4,Math.min(34,bh*.55)),i.color,power*Math.sin(Math.PI*t)*i.glow/100*.25);}ctx.restore();return true;}if(['freeze','crack'].includes(i.mode)&&!reduced){drawIce(item,Math.max(0,Math.min(1,q)));return true;}if(['float','flow','sink'].includes(i.mode)&&!reduced){const t=Math.max(0,Math.min(1,q)),envelope=Math.sin(Math.PI*t),pwr=i.strength/100;const rects=f.rects;for(const rr of rects.slice(0,12)){const bx=(rr.x-r.left)*sx,by=(rr.y-r.top)*sy,bw=rr.width*sx,bh=rr.height*sy;const cx=bx+bw*.5,cy=by+bh*.7;ctx.strokeStyle=i.color;for(let j=0;j<9;j++){const age=(t*2+j*.173)%1,px=bx+bw*((j*.618)%1)+Math.sin(j*8+t*5)*6,py=cy-age*(bh+18);ctx.globalAlpha=pwr*envelope*(1-age)*.7;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(px,py,1.5+j%3,0,Math.PI*2);ctx.stroke();}if(i.glow>0){ctx.globalAlpha=pwr*envelope*i.glow/100*.6;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(cx,cy,Math.max(5,bw*.55*(.7+t*.5)),Math.max(2,bh*.13),0,0,Math.PI*2);ctx.stroke();}}ctx.globalAlpha=1;return true;}if(i.mode==='burn'&&!reduced){const t=Math.max(0,Math.min(1,item.thaw?(q-.3)/.7:q)),pwr=i.strength/100;for(const rr of f.rects.slice(0,24)){const bx=(rr.x-r.left)*sx,by=(rr.y-r.top)*sy,bw=rr.width*sx,bh=rr.height*sy;const edge=by+bh*(1-Math.min(1,t*1.25)*pwr);for(let j=0;j<12;j++){const seed=(j*0.61803398875)%1,age=(t*2.8+j*.137)%1;const x=bx+bw*seed+Math.sin(j*9+t*8)*age*9,y=edge-age*(12+bh*.8);const size=Math.max(.7,Math.min(3,bh*.055))*(1-age*.6);ctx.globalAlpha=pwr*(1-age)*Math.sin(Math.PI*t);ctx.fillStyle=age<.28?i.color:age<.65?'#70635d':'#a29b92';impactParticle(x,y,size,size,ctx.fillStyle,i.style);if(age<.25&&i.glow>0)dot(x,y,size*3,i.color,pwr*(1-age)*i.glow/100*.45);}}return true;}for(const rr of f.rects.slice(0,64)){const x=(rr.x+rr.width/2-r.left)*sx,y=(rr.y+rr.height/2-r.top)*sy;const rad=Math.max(5,Math.min(85,Math.max(rr.width*sx,rr.height*sy)*.65+10));dot(x,y,rad,i.color,alpha*(i.mode==='flash'?.8:.35)*i.glow/100);}return true;});
 for(const item of s.held)if(['freeze','crack'].includes(item.i.mode)&&item.i.end==='stay'&&!reduced)drawIce(item,1,true);
 ctx.globalAlpha=1;if(!s.fields.length&&!s.impacts.length&&entries.every(e=>(!e.c||!e.c.strength||e.done)&&(!e.i||e.i.trigger!=='self'||e.selfDone||!e.i.strength))){if(!s.held.length&&!fieldRecords(s).size&&!Array.from(space.records.values()).some(v=>v.active&&v.index<p.index)){stop(p);return;}}s.raf=requestAnimationFrame(tick);
 }s.raf=requestAnimationFrame(tick);
 }
 P.clearTextCastPreview=function(){start(this,true,true);};P.refreshTextCastPreview=function(preview=true){start(this,preview);};const render=P._render;P._render=function(){for(const v of this._ahTextCast?.fields||[])v.anim.cancel();captureSpaceBeforeRender(this);stop(this);restoreSpaceStyles(this._ahSpace);const result=render.apply(this,arguments);start(this);return result;};for(const key of ['destroy','finish','showCover','load']){const old=P[key];if(typeof old==='function')P[key]=function(){stop(this);this._ahFieldLedger=null;resetSpace(this,true);const r=old.apply(this,arguments);if(key!=='load'){stop(this);resetSpace(this,true);}return r;};}
})(typeof window!=='undefined'?window:globalThis);
