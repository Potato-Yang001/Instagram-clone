import { useDispatch, useSelector } from "react-redux";
import { updatePost } from "../features/posts/postsSlice";
import { useEffect, useState, useContext } from "react";
import { Button, Col, Form, Modal, Row, Image } from "react-bootstrap";
import { ProfileContext } from "../App";

function UpdatePostModal({ show, handleClose, postId }) {
    const { image, name } = useContext(ProfileContext)
    const dispatch = useDispatch()

    const post = useSelector((state) =>
        state.posts.find((post) => post.id === postId)
    )

    const [imageUrl, setImageUrl] = useState('')
    const [description, setDescription] = useState('')
    const [invalidUrl, setInvalidUrl] = useState(false)

    useEffect(() => {
        if (post) {
            setImageUrl(post.image)
            setDescription(post.description)
        }
    }, [post])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (imageUrl) {
            dispatch(
                updatePost({
                    id: postId,
                    image: imageUrl,
                    description
                })
            )
            setImageUrl('')
            setDescription('')
            handleClose()
        } else {
            setInvalidUrl(true)
        }
    }

    const handleImageError = () => {
        setInvalidUrl(true)
    }

    const handleImageLoad = () => {
        setInvalidUrl(false)
    }

    return (
        <Modal show={show} onHide={handleClose} size="1g">
            <Modal.Header>
                <Modal.Title>Edit  Post</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Row>
                        <Col sm={7} style={{ margin: '0px' }}>
                            <Image
                                src={imageUrl ? imageUrl : "http://sig1.co/img-placeholder-1"}
                                alt='uploaded content'
                                onError={handleImageError}
                                onLoad={handleImageLoad}
                                style={{ width: '100%' }}
                            />
                        </Col>
                        <Col sm={5}>
                            <Image
                                src={image}
                                alt='uploaded'
                                style={{ width: '32px' }}
                                roundedCircle
                            />
                            <span className="ms-3">{name}</span>
                            <Form.Control
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                className="my-3"
                                placeholder="Add image url"
                            />
                            {invalidUrl && (
                                <div className="text-danger">Invalid URL or faild to uploaded</div>
                            )}
                            <Form.Control
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                as="textarea"
                                rows={3}
                                placeholder="Write a caption..."
                            />
                            <br />
                            <Button type="submit" style={{ width: '100%' }}>Share</Button>
                        </Col>
                    </Row>
                </Modal.Body>
            </Form>
        </Modal>
    )
}

export default UpdatePostModal