import React, { useEffect, useState } from "react"
import ReactStars from "react-rating-stars-component"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/pagination"
import "../../App.css"
import { FaStar } from "react-icons/fa"
import { Autoplay, FreeMode, Pagination } from "swiper"
import { apiConnector } from "../../services/apiConnector"
import { ratingsEndpoints } from "../../services/apis"

// Fallback reviews shown when no real reviews exist in the DB yet
const DUMMY_REVIEWS = [
  {
    user: { firstName: "Aarav", lastName: "Sharma", image: "" },
    course: { courseName: "Full Stack Web Development" },
    review: "This platform is absolutely amazing! The course content is well structured and easy to follow. Highly recommended for beginners.",
    rating: 5,
  },
  {
    user: { firstName: "Priya", lastName: "Mehta", image: "" },
    course: { courseName: "React JS Masterclass" },
    review: "Great learning experience. The instructor explains every concept clearly with practical examples. Loved the project-based approach.",
    rating: 4.5,
  },
  {
    user: { firstName: "Rohit", lastName: "Verma", image: "" },
    course: { courseName: "Node.js Backend Development" },
    review: "Excellent course! I built my first REST API within a week. The support community is also very helpful and active.",
    rating: 4,
  },
  {
    user: { firstName: "Simran", lastName: "Kaur", image: "" },
    course: { courseName: "MongoDB for Beginners" },
    review: "Very detailed and beginner-friendly. I finally understand databases after this course. Worth every penny!",
    rating: 5,
  },
  {
    user: { firstName: "Arjun", lastName: "Nair", image: "" },
    course: { courseName: "JavaScript Fundamentals" },
    review: "The explanations are clear and the projects are practical. I went from zero to building real apps in just a few weeks.",
    rating: 4.5,
  },
  {
    user: { firstName: "Neha", lastName: "Gupta", image: "" },
    course: { courseName: "Full Stack Web Development" },
    review: "StudyNotion has transformed my learning journey. The video quality and content depth are top-notch. 10/10 would recommend.",
    rating: 5,
  },
  {
    user: { firstName: "Karan", lastName: "Singh", image: "" },
    course: { courseName: "React JS Masterclass" },
    review: "Best online learning platform I have used so far. The courses are up to date with industry standards and very engaging.",
    rating: 4,
  },
]

function ReviewSlider() {
  const [reviews, setReviews] = useState([])
  const truncateWords = 15

  useEffect(() => {
    ;(async () => {
      try {
        const { data } = await apiConnector(
          "GET",
          ratingsEndpoints.REVIEWS_DETAILS_API
        )
        if (data?.success && data?.data?.length > 0) {
          setReviews(data.data)
        } else {
          // No real reviews yet — use fallback dummy reviews
          setReviews(DUMMY_REVIEWS)
        }
      } catch (error) {
        // API failed — still show fallback so section is never empty
        setReviews(DUMMY_REVIEWS)
      }
    })()
  }, [])

  return (
    <div className="text-white">
      <div className="my-[50px] h-[184px] max-w-maxContentTab lg:max-w-maxContent">
        <Swiper
          slidesPerView={4}
          spaceBetween={25}
          loop={true}
          freeMode={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[FreeMode, Pagination, Autoplay]}
          className="w-full"
        >
          {reviews.map((review, i) => {
            return (
              <SwiperSlide key={i}>
                <div className="flex flex-col gap-3 bg-richblack-800 p-3 text-[14px] text-richblack-25">
                  <div className="flex items-center gap-4">
                    <img
                      src={
                        review?.user?.image
                          ? review?.user?.image
                          : `https://api.dicebear.com/5.x/initials/svg?seed=${review?.user?.firstName} ${review?.user?.lastName}`
                      }
                      alt=""
                      className="h-9 w-9 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <h1 className="font-semibold text-richblack-5">
                        {`${review?.user?.firstName} ${review?.user?.lastName}`}
                      </h1>
                      <h2 className="text-[12px] font-medium text-richblack-500">
                        {review?.course?.courseName}
                      </h2>
                    </div>
                  </div>
                  <p className="font-medium text-richblack-25">
                    {review?.review.split(" ").length > truncateWords
                      ? `${review?.review
                          .split(" ")
                          .slice(0, truncateWords)
                          .join(" ")} ...`
                      : `${review?.review}`}
                  </p>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-yellow-100">
                      {review.rating.toFixed(1)}
                    </h3>
                    <ReactStars
                      count={5}
                      value={review.rating}
                      size={20}
                      edit={false}
                      activeColor="#ffd700"
                      emptyIcon={<FaStar />}
                      fullIcon={<FaStar />}
                    />
                  </div>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </div>
  )
}

export default ReviewSlider