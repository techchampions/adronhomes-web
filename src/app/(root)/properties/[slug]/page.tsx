"use client";

import Button from "@/components/Button";
import InputField from "@/components/InputField";
import Loader from "@/components/Loader";
import SelectField from "@/components/SelectField";
import { useEnquireProperty, useGetPropertyByID } from "@/data/hooks";
import { formatDate, formatPrice } from "@/utils/formater";
import DOMPurify from "dompurify";
import { Form, Formik } from "formik";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";
import { FaHeart, FaMapMarker } from "react-icons/fa";
import { IoIosCheckmarkCircleOutline, IoLogoWhatsapp } from "react-icons/io";
import Slider from "react-slick";
import * as Yup from "yup";

import { FileStack, MapPinned } from "lucide-react";
import { GiGate } from "react-icons/gi";
import { GrDocumentUser } from "react-icons/gr";
import {
  IoCarSportOutline,
  IoCheckmark,
  IoClose,
  IoConstructOutline,
} from "react-icons/io5";
import { LiaToiletSolid } from "react-icons/lia";
import { LuFence } from "react-icons/lu";
import { MdOutlineLandscape } from "react-icons/md";
import { PiRoadHorizonDuotone } from "react-icons/pi";
// import Link from "next/link";
import Start from "@/components/SubscribeComponents/Start";
import { TbBed } from "react-icons/tb";
import { useModal } from "../../../../../store/modal.store";

const PropertyImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMap, setshowMap] = useState(false);
  const [showFiles, setshowFiles] = useState(false);
  const slider1 = useRef<Slider>(null);
  const params = useParams();
  const slug = String(params?.slug);
  const [requestSent, setRequestSent] = useState(false);
  const { data, isLoading, error } = useGetPropertyByID(slug);
  const { mutate: enquire, isPending } = useEnquireProperty();
  const modal = useModal();

  if (isLoading || !data) return <Loader />;
  if (error) return <p>Error loading property.</p>;
  const name = data?.data.properties.name;
  const price = data?.data.properties.price;
  let address = "All Adron locations.";
  if (
    data?.data.properties.street_address &&
    data?.data.properties.state &&
    data?.data.properties.country
  ) {
    address = `${data?.data.properties.street_address}, ${data?.data.properties.state} ${data?.data.properties.country}`;
  }
  const images = data?.data.properties.photos ?? [];
  const item = data?.data.properties;
  const description = data.data.properties.description;
  const sanitizedHTML = DOMPurify.sanitize(description);
  console.log(sanitizedHTML);
  // Filter items by purpose

  const isRented =
    item?.purpose?.includes("rent") || item?.purpose?.includes("Rent") || false;
  const bungalows = item.details.filter(
    (item) => item.purpose.toLowerCase() == "bungalow"
  );
  const duplexes = item.details.filter(
    (item) => item.purpose.toLowerCase() == "duplex"
  );

  // Calculate totals
  const bungalowTotal = bungalows.reduce((sum, item) => sum + item.value, 0);
  const duplexTotal = duplexes.reduce((sum, item) => sum + item.value, 0);
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    interest_option: Yup.string().required("Interest is required"),
    discovery_method: Yup.string().required("required"),
    description: Yup.string().required("Message is required"),
    email: Yup.string()
      .trim()
      .required("Email is required")
      .matches(
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
        "Enter a valid email address"
      ),
    phone: Yup.string().required("Phone is required"),
  });
  const subscribe = () => {
    modal.openModal(<Start property_id={item.id} />);
  };

  const NextArrow = ({ onClick }: { onClick?: () => void }) => (
    <div
      onClick={onClick}
      className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10 bg-white/60 bg-opacity-50 hover:bg-opacity-70 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
    >
      <svg
        className="w-5 h-5 text-gray-800"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </div>
  );

  const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
    <div
      onClick={onClick}
      className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10 bg-white/60 bg-opacity-50 hover:bg-opacity-70 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
    >
      <svg
        className="w-5 h-5 text-gray-800"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </div>
  );

  const mainSettings = {
    arrows: images && images.length > 1, // Only show arrows if multiple images
    nextArrow: images && images.length > 1 ? <NextArrow /> : undefined,
    prevArrow: images && images.length > 1 ? <PrevArrow /> : undefined,
    infinite: images && images.length > 1, // Only enable infinite for multiple images
    slidesToShow: 1,
    swipeToSlide: images && images.length > 1, // Only allow swiping for multiple images
    beforeChange: (_: number, next: number) => setCurrentIndex(next),
  };
  return (
    <div className="flex flex-col w-full px-4 md:px-10 pb-32">
      <div className="w-[100%] flex flex-col lg:flex-row justify-between md:items-center my-5">
        <div className="flex flex-col">
          <h1 className=" text-3xl md:text-6xl font-bold">
            {/* Treasure Parks and Gardens  */}
            {name}
          </h1>
          <p className="flex gap-2">
            <FaMapMarker />
            <span>{address}</span>
          </p>
        </div>
        <div className="flex flex-col justify-between">
          <p className="text-xl md:text-4xl font-bold">
            {isRented ? "" : formatPrice(price)}
          </p>
          <div className="flex gap-2">
            <div className="rounded-full bg-white w-10 h-10 flex justify-center items-center">
              <FaHeart />
            </div>
            {isRented ? (
              <a href={data.data.properties.whatsapp_link}>
                <Button
                  label="Inquire on WhatsApp"
                  icon={<IoLogoWhatsapp size={18} />}
                  className="px-6 py-3 text-sm bg-adron-green"
                />
              </a>
            ) : (
              <Button
                label="Subscribe"
                className="px-6 py-3 text-sm bg-adron-green"
                onClick={subscribe}
              />
              // <Link
              //   href={`https://user.adronhomes.com/dashboard/properties/${item.id}`}
              //   className="bg-adron-green rounded-3xl h-10 flex items-center justify-center text-white flex-1 text-center text-sm"
              // >
              //   SubScribe
              // </Link>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-between gap-10">
        {/* Property details */}

        {/* Main slider and thumbnails */}
        <div className="w-full md:w-[70%] mx-auto">
          {/* Main slider */}
          {images.length > 0 ? (
            <Slider
              {...mainSettings}
              ref={slider1}
              className="rounded-2xl overflow-hidden"
            >
              {images?.map((img, i) => (
                <div key={i} className="relative h-[300px] md:h-[400px] w-full">
                  <Image
                    src={img}
                    alt={`House ${i}`}
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>
              ))}
            </Slider>
          ) : (
            <div className="relative w-full h-[300px] md:h-[400px]">
              <Image
                src={item.display_image}
                alt={`House ${item.display_image}`}
                fill
                className="object-cover rounded-xl w-full h-full"
              />
            </div>
          )}

          {/* Thumbnails */}
          <div className="mt-5 grid grid-cols-5 gap-3">
            {images?.map((img, i) => (
              <div
                key={i}
                onClick={() => slider1.current?.slickGoTo(i)}
                className={`relative h-[75px] md:h-[150px] w-full rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                  currentIndex === i
                    ? "border-adron-green"
                    : "border-transparent"
                }`}
              >
                <Image
                  src={img}
                  alt={`Thumb ${i}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col my-5 gap-10">
            <div className="flex justify-between mb-5">
              <div className="flex flex-col">
                <p className="text-md text-black">Property Type</p>
                <p className="text-md text-gray-500">Land</p>
              </div>
              <div className="flex flex-col">
                <p className="text-md text-black">Size</p>
                <div className="flex items-center gap-1">
                  <Image src="/ruler.svg" width={14} height={14} alt="ruler" />

                  <span className="text-md text-gray-500">
                    {data?.data.properties.size} SqM
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {item?.category == "estate" ? (
                <div className="text-sm flex flex-wrap ml-5 divide-adron-gray-300 divide-x-1 py-1 mb-2 border-b-1 border-b-gray-300">
                  {item?.topography != null && (
                    <li className="flex items-center gap-2 px-2">
                      <MdOutlineLandscape />
                      <span>{item.topography}</span>
                    </li>
                  )}
                  {item?.road_access != null && (
                    <li className="flex items-center gap-2 px-2">
                      <PiRoadHorizonDuotone /> <span>{item?.road_access}</span>
                    </li>
                  )}
                  {item?.gated_estate != null && (
                    <li className="flex items-center gap-2 px-2">
                      <GiGate />{" "}
                      <span>
                        {item.gated_estate === "Yes" ? "Gated" : "No gates"}
                      </span>
                    </li>
                  )}
                  {item?.fencing != null && (
                    <li className="flex items-center gap-2 px-2">
                      <LuFence />{" "}
                      <span>
                        {item.fencing === "Yes" ? "Fenced" : "Not Fenced"}
                      </span>
                    </li>
                  )}
                </div>
              ) : (
                <div className="text-sm flex flex-wrap ml-5 divide-adron-gray-300 divide-x-1 py-1 mb-2 border-b-1 border-b-gray-300">
                  {item?.no_of_bedroom != null && (
                    <li className="flex items-center gap-2 px-2">
                      <TbBed />
                      <span>{item?.no_of_bedroom} Bedrooms</span>
                    </li>
                  )}
                  {item?.number_of_bathroom != null && (
                    <li className="flex items-center gap-2 px-2">
                      <LiaToiletSolid />
                      <span>{item?.number_of_bathroom} Bathroom</span>
                    </li>
                  )}
                  {item?.parking_space != null && (
                    <li className="flex items-center gap-2 px-2">
                      <IoCarSportOutline />
                      <span>{item?.parking_space} Vehicle Parking Space</span>
                    </li>
                  )}
                  {item?.year_built != null && (
                    <li className="flex items-center gap-2 px-2">
                      <IoConstructOutline />
                      <span>Built Year {formatDate(item?.year_built)}</span>
                    </li>
                  )}
                </div>
              )}

              <p className="text-md text-gray-500 ml-5">
                {data?.data.properties.overview}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-md">Description</h4>
              <div className="text-md text-gray-500 ml-5">
                <div
                  dangerouslySetInnerHTML={{ __html: sanitizedHTML }}
                  className="prose  prose-lg
                  max-w-none prose-headings:font-bold [&>*]:text-gray-700 [&>*]:text-xs prose-headings:text-gray-900 [&>h2]:!font-adron-bold [&>h1]:text-3xl [&>h2]:text-2xl [&>h3]:text-xl [&>p]:my-5 [&>p]:text-gray-700 [&>p]:leading-relaxed [&>p]:text-xs [&>a]:text-blue-600 [&>a]:no-underline [&>a]:border-b-2 [&>a]:border-blue-300 [&>a]:hover:border-blue-600 [&>strong]:text-gray-900 [&>ul]:list-inside [&>ol]:list-inside [&>ul]:list-disc [&>ol]:list-decimal [&>li]:my-1 blockquote:border-l-4 blockquote:border-gray-300 blockquote:pl-4 blockquote:italic [&>img]:rounded-lg [&>img]:shadow-md [&>table]:border [&>table]:border-gray-200 [&>th]:bg-gray-50 [&>th]:p-2 [&>td]:p-2 "
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-md">Features</h4>
              <div className="text-md ml-5 grid grid-cols-1 md:grid-cols-3 text-gray-500 space-y-2">
                {data?.data.properties.features?.map((list) => (
                  <div key={list} className="flex gap-2 items-center">
                    <IoIosCheckmarkCircleOutline /> <div>{list}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-md">Address</h4>
              <div className="grid md:grid-cols-2 gap-2">
                <div className="relative overflow-x-hidden">
                  <div className="w-full text-sm text-left rtl:text-right text-gray-500">
                    <div>
                      <div className="p-3 flex justify-between gap-2 bg-white border-b border-gray-200">
                        <div className="font-medium text-gray-900 whitespace-nowrap truncate">
                          Country
                        </div>
                        <div className=" truncate ">
                          {data?.data.properties.country}
                        </div>
                      </div>

                      <div className="p-3 flex justify-between gap-2 bg-white border-b border-gray-200">
                        <div className=" font-medium text-gray-900 whitespace-nowrap ">
                          State
                        </div>
                        <div className="">{data?.data.properties.state}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative overflow-x-hidden">
                  <div className="w-full text-sm text-left rtl:text-right text-gray-500">
                    <div>
                      <div className="p-3 flex justify-between gap-2 bg-white border-b border-gray-200">
                        <div className=" font-medium text-gray-900 whitespace-nowrap">
                          Nearby Landmark
                        </div>
                        <div className="">
                          {data?.data.properties.nearby_landmarks}
                        </div>
                      </div>

                      <div className="p-3 flex justify-between gap-2 bg-white border-b border-gray-200">
                        <div className=" font-medium text-gray-900 whitespace-nowrap">
                          Address
                        </div>
                        <div className=" line-clamp-1 truncate">
                          {data?.data.properties.street_address}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-md">Property Document Type</h4>
              <div className="flex items-center gap-2 ml-5 text-gray-500">
                <GrDocumentUser />
                <span>{data.data.properties.title_document_type}</span>
              </div>
            </div>

            {/* New Additional details */}
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-md">Additional Details</h4>

              <div className="grid md:grid-cols-2 gap-2">
                {/* Split details in half for two tables */}
                {item?.details && item.details.length > 0 ? (
                  <>
                    <div className="relative overflow-x-hidden">
                      <div className="bg-white font-extrabold p-3 border-b flex justify-between border-gray-200 min-w-0">
                        Bungalow
                      </div>
                      <div className="w-full text-sm text-left rtl:text-right text-gray-500">
                        {bungalows.length > 0 ? (
                          <>
                            {bungalows.map((detail) => (
                              <div
                                key={detail.id}
                                className="bg-white p-3 border-b flex justify-between border-gray-200 min-w-0"
                              >
                                <div className="">
                                  <div
                                    // scope="row"
                                    className="truncate font-medium text-gray-900 whitespace-nowrap"
                                  >
                                    {detail.name.trim()}{" "}
                                    {detail.purpose && (
                                      <div className="text-xs text-gray-500">
                                        purpose: {detail.purpose}
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <span className=" truncate ">
                                  {formatPrice(detail.value)}
                                </span>
                              </div>
                            ))}
                            <div className="bg-white p-3 border-b flex justify-between border-gray-200 min-w-0">
                              <div className="">
                                <div
                                  // scope="row"
                                  className="truncate font-bold text-gray-900 whitespace-nowrap"
                                >
                                  Total:{" "}
                                </div>
                              </div>
                              <span className=" truncate font-bold">
                                {formatPrice(bungalowTotal)}
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="">No Items Found...</div>
                        )}
                      </div>
                    </div>
                    <div className="relative overflow-x-hidden">
                      <div className="bg-white font-extrabold p-3 border-b flex justify-between border-gray-200 min-w-0">
                        Duplex
                      </div>

                      <div className="w-full text-sm text-left rtl:text-right text-gray-500">
                        {duplexes.length > 0 ? (
                          <>
                            {duplexes.map((detail) => (
                              <div
                                key={detail.id}
                                className="bg-white p-3 border-b flex justify-between border-gray-200 min-w-0"
                              >
                                <div className="">
                                  <div
                                    // scope="row"
                                    className="truncate font-medium text-gray-900 whitespace-nowrap"
                                  >
                                    {detail.name.trim()}{" "}
                                    {detail.purpose && (
                                      <div className="text-xs text-gray-500">
                                        purpose: {detail.purpose}
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <span className="">
                                  {formatPrice(detail.value)}
                                </span>
                              </div>
                            ))}
                            <div className="bg-white p-3 border-b flex justify-between border-gray-200 min-w-0">
                              <div className="">
                                <div
                                  // scope="row"
                                  className="truncate font-bold text-gray-900 whitespace-nowrap"
                                >
                                  Total:{" "}
                                </div>
                              </div>
                              <span className=" truncate font-bold">
                                {formatPrice(duplexTotal)}
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="">No Items found...</div>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-gray-500 text-sm col-span-2">
                    No additional details available.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Interest Form  */}

        <div className="w-full md:w-[30%] space-y-3">
          <Formik
            initialValues={{
              name: "",
              email: "",
              phone: "",
              interest_option: item?.type.name,
              discovery_method: "",
              property_id: item?.id,
              description: "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              const payload = { ...values, email: values.email.trim() };
              console.log("Request values:", payload);
              if (values.description) {
                enquire(payload, {
                  onSuccess() {
                    setRequestSent(true);
                  },
                  onError() {
                    setRequestSent(false);
                  },
                });
              } else {
                setRequestSent(false);
              }
            }}
          >
            <Form className="bg-white rounded-4xl p-5">
              <div className="flex flex-col gap-2">
                <h4 className="text-2xl md:text-3xl font-bold">
                  Interest Form
                </h4>
                <p className="text-xs text-gray-500 mb-2">
                  Fill the interest form or send us a message on whatsapp.
                </p>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="location"
                    className="flex gap-1 items-center text-[10px] text-adron-gray-300"
                  >
                    Name
                  </label>
                  <InputField
                    className="py-3"
                    placeholder=""
                    type="text"
                    name="name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="location"
                    className="flex gap-1 items-center text-[10px] text-adron-gray-300"
                  >
                    Email
                  </label>

                  <InputField
                    className="py-3"
                    placeholder="name@email.com"
                    type="email"
                    name="email"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="location"
                    className="flex gap-1 items-center text-[10px] text-adron-gray-300"
                  >
                    Phone No.
                  </label>

                  <InputField
                    className="py-3"
                    placeholder=""
                    type="text"
                    name="phone"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="location"
                    className="flex gap-1 items-center text-[10px] text-adron-gray-300"
                  >
                    Message
                  </label>

                  <InputField
                    className="py-3 rounded-lg"
                    placeholder="I am interested in this property"
                    type="textarea"
                    name="description"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="location"
                    className="flex gap-1 items-center text-[10px] text-adron-gray-300"
                  >
                    Interest
                  </label>

                  <SelectField
                    name="interest_option"
                    placeholder="Status"
                    options={["Land", "House"]}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="how did you hear about us"
                    className="flex gap-1 items-center text-[10px] text-adron-gray-300"
                  >
                    How did you hear about us?
                  </label>

                  <SelectField
                    name="discovery_method"
                    placeholder="Select one"
                    options={[
                      "Google Search",
                      "Facebook",
                      "Instagram",
                      "X.com",
                      "Tik Tok",
                      "Linkedin",
                      "Marketer Referal",
                      "Office walk-in",
                    ]}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 text-xs gap-1 mt-8">
                {requestSent ? (
                  <Button
                    label="Request Sent!"
                    icon={<IoCheckmark />}
                    className="bg-adron-green flex-1 py-1 col-span-2"
                  />
                ) : (
                  <>
                    <Button
                      label="Submit"
                      type="submit"
                      isLoading={isPending}
                      disabled={isPending || requestSent}
                      className="bg-adron-green"
                    />
                    <a href={`tel:${item.contact_number}`} className="">
                      <Button label="Call" className="bg-black text-white" />
                    </a>
                    <a
                      href={data.data.properties.whatsapp_link}
                      className="col-span-3"
                    >
                      <Button
                        label="WhatsApp"
                        className="bg-green-500"
                        icon={<IoLogoWhatsapp size={15} />}
                      />
                    </a>
                  </>
                )}
              </div>
            </Form>
          </Formik>
          {data?.data.properties.video_link && (
            <div className="video-responsive w-full h-[250px] md:h-[150px] rounded-2xl overflow-hidden">
              <iframe
                className="w-full h-full"
                src={data?.data.properties.video_link || ""}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}
          {data?.data.properties.property_map && (
            <Button
              rightIcon={<MapPinned size={16} />}
              label="See Property on map"
              onClick={() => setshowMap(true)}
              className="bg-adron-green"
            />
          )}
          {data?.data.properties.property_files &&
            data?.data.properties.property_files.length > 0 && (
              <Button
                rightIcon={<FileStack />}
                label="See Property Documents"
                onClick={() => setshowFiles(true)}
                className="bg-gray-700"
              />
            )}
        </div>
      </div>
      {showMap && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          onClick={() => setshowMap(false)}
        >
          <div
            className="bg-white p-5 rounded-xl shadow-lg w-[98%] md:w-fit"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-3 text-gray-600 bg-white p-2 rounded-full hover:text-gray-900"
              onClick={() => setshowMap(false)}
              aria-label="Close"
            >
              <IoClose size={24} />
            </button>

            <div className="w-full md:w-[600px] h-[360px] rounded-lg overflow-hidden">
              {/* <StreetView lat={40.748817} lng={-73.985428} /> */}
              <iframe
                src={data?.data.properties.property_map || ""}
                className="w-full h-full"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      )}
      {showFiles && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          onClick={() => setshowFiles(false)}
        >
          <div
            className="bg-white p-5 rounded-xl shadow-lg w-[98%] md:w-fit"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-3 text-gray-600 bg-white p-2 rounded-full hover:text-gray-900"
              onClick={() => setshowMap(false)}
              aria-label="Close"
            >
              <IoClose size={24} />
            </button>

            <div className="w-full md:w-[600px] h-[360px] rounded-lg overflow-hidden">
              <iframe
                src={data?.data.properties.property_files[0] || ""}
                className="w-full h-full"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyImageSlider;
